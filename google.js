const scriptURL = 'https://script.google.com/macros/s/AKfycbwJBN2IWvasptIVJRf6DE976rP6BIcYdrLZEX_e7krYvrY3s73KI-CA7H9ituf9-8ZU/exec'

const form = document.forms['contact-form']

form.addEventListener('submit', e => {
  
  e.preventDefault()
  
  fetch(scriptURL, { method: 'POST', body: new FormData(form)})
  .then(response => alert("Thank you! Form is submitted" ))
  .then(() => { window.location.reload(); })
  .catch(error => console.error('Error!', error.message))
})