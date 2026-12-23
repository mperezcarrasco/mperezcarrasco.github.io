// Opens and closes the project details: <button data-dialog="ID"> opens <dialog id="ID">.
document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-dialog]');
  if (opener) {
    const dialog = document.getElementById(opener.dataset.dialog);
    if (!dialog) throw new Error(`No project details with id "${opener.dataset.dialog}"`);
    dialog.showModal();
    dialog.scrollTop = 0;
  } else if (event.target.matches('dialog .close')) {
    event.target.closest('dialog').close();
  } else if (event.target.matches('dialog')) {
    // The target is the dialog itself for its padding and for the backdrop; only the backdrop closes it.
    const box = event.target.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) event.target.close();
  }
});
