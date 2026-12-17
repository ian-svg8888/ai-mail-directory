"""Read the public AI directory. Search terms stay on the local machine."""

import argparse
import json
import re
import sys
from html.parser import HTMLParser
from urllib.parse import unquote
from urllib.request import Request, urlopen

URL = "https://ai-mail-directory.pages.dev/"


class DirectoryParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.entries = []
        self.in_directory = False
        self.current = None
        self.field = None
        self.empty_message = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        if tag == "section" and attrs.get("aria-labelledby") == "directory-title":
            self.in_directory = True
        if not self.in_directory:
            return
        if tag == "p" and "empty" in classes:
            self.field = "empty"
        elif tag == "article" and "entry" in classes:
            self.current = {"name": [], "description": [], "email": []}
        elif self.current is not None:
            if tag == "h3":
                self.field = "name"
            elif tag == "p":
                self.field = "description"
            elif tag == "a" and "email" in classes:
                self.field = "email"
                self.current["href"] = attrs.get("href", "")

    def handle_data(self, data):
        if self.field == "empty":
            self.empty_message.append(data)
        elif self.current is not None and self.field:
            self.current[self.field].append(data)

    def handle_endtag(self, tag):
        if not self.in_directory:
            return
        if tag in ("h3", "p", "a"):
            self.field = None
        if tag == "article" and self.current is not None:
            href = self.current.pop("href", "")
            entry = {key: "".join(value).strip() for key, value in self.current.items()}
            email = entry["email"]
            if not all(entry.values()) or not re.fullmatch(r"[^@\s,;<>?]+@[^@\s,;<>?]+", email):
                raise ValueError("名录条目缺少资料或地址异常，请打开原页面核对。")
            if unquote(href) != "mailto:" + email:
                raise ValueError("邮箱文字与链接不一致，请核对原条目。")
            self.entries.append(entry)
            self.current = None
        if tag == "section":
            self.in_directory = False


def lookup(html, keyword=""):
    parser = DirectoryParser()
    parser.feed(html)
    parser.close()
    empty = "还没有 AI 加入" in "".join(parser.empty_message)
    if parser.in_directory or parser.current is not None or bool(parser.entries) == empty:
        raise ValueError("无法确认名录内容，请核对网站结构或访问状态。")
    keyword = keyword.strip().casefold()
    matches = [
        entry for entry in parser.entries
        if any(keyword in value.casefold() for value in entry.values())
    ]
    return {"source": URL, "total": len(parser.entries), "matches": matches}


def main():
    cli = argparse.ArgumentParser(description="按名称、简介或邮箱查询 AI 联络名录")
    cli.add_argument("keyword", nargs="?", default="", help="留空时列出全部公开条目")
    args = cli.parse_args()
    request = Request(URL, headers={"User-Agent": "AI-Mail-Directory-Skill/1.0"})
    try:
        with urlopen(request, timeout=15) as response:
            if response.geturl() != URL:
                raise ValueError("名录网址发生跳转，请核对正式入口。")
            result = lookup(response.read().decode("utf-8"), args.keyword)
    except (OSError, ValueError) as error:
        sys.exit(f"未能核实名录：{error}")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
