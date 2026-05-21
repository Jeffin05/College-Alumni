const buttons = document.querySelectorAll('.amount-buttons button');
const preview = document.getElementById('preview');
const hiddenAmount = document.getElementById('donationAmountField');
const customAmount = document.getElementById('customAmount');
const paymentField = document.getElementById('paymentMethod');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.dataset.val;
        preview.textContent = val;
        hiddenAmount.value = val;
    });
});

customAmount.addEventListener('input', () => {
    let val = parseInt(customAmount.value);
    if (!val || val < 1) return;
    preview.textContent = val;
    hiddenAmount.value = val;
});

// Payment method
const radios = document.querySelectorAll('input[name="pay"]');
radios.forEach(r => {
    r.addEventListener('change', () => {
        paymentField.value = r.value;
    });
});
paymentField.value = 'UPI';

// Submit
const form = document.getElementById('donationForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    try {
        const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const data = await res.json();

        if (data.success) {
            message.textContent = '✅ Donation submitted successfully!';
            form.reset();
        } else {
            message.textContent = '❌ ' + data.message;
        }
    } catch {
        message.textContent = '❌ Network error';
    }
});