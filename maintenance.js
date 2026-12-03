(() => {
 const ACCESS_CODE = '522';
 const form = document.getElementById('accessForm');
 const input = document.getElementById('accessCode');
 const status = document.getElementById('accessStatus');
 const closed = document.getElementById('closedPage');
 const message = document.getElementById('messagePage');
 form.addEventListener('submit', event => {
  event.preventDefault();
  if (input.value.trim() === ACCESS_CODE) {
   closed.hidden = true;
   message.hidden = false;
   status.textContent = '';
   document.getElementById('backToClosed').focus();
  } else {
   status.textContent = 'Sayı doğru değil, tekrar dene.';
   input.select();
  }
 });
 document.getElementById('backToClosed').addEventListener('click', () => {
  message.hidden = true;
  closed.hidden = false;
  input.value = '';
  input.focus();
 });
})();
