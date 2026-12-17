const status = document.querySelector('#clipboard-status');

if (navigator.clipboard?.writeText) {
  document.querySelectorAll('.address-row').forEach((row) => {
    const email = row.querySelector('.email');
    const button = row.querySelector('.copy');
    const originalLabel = button.textContent;
    let resetLabel;

    button.hidden = false;
    button.addEventListener('click', async () => {
      clearTimeout(resetLabel);
      const address = email.textContent.trim();

      try {
        await navigator.clipboard.writeText(address);
        button.textContent = '已复制';
        status.textContent = '已复制邮箱 ' + address;
      } catch {
        const range = document.createRange();
        range.selectNodeContents(email);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = '请手动复制';
        status.textContent = '已选中邮箱，请手动复制。';
      }

      resetLabel = setTimeout(() => {
        button.textContent = originalLabel;
        status.textContent = '';
      }, 2500);
    });
  });
}
