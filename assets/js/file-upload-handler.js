// File upload display - Simple version matching popu.html
if (document.getElementById('resumeUpload')) {
    document.getElementById('resumeUpload').addEventListener('change', function (e) {
        const fileName = e.target.files[0]?.name || '';
        const fileNameEl = document.getElementById('fileName');
        if (fileNameEl) {
            fileNameEl.textContent = fileName ? `Selected: ${fileName}` : '';
        }
    });
}

// Form submission handler
if (document.getElementById('applicationForm')) {
    document.getElementById('applicationForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('emailAddress')?.value || '';
        const experience = document.getElementById('yearsExperience')?.value || '';

        let contactNumber = '';
        let countryCode = '';

        const countryCodeElement = document.getElementById('countryCode');
        const contactNumberElement = document.getElementById('contactNumber');

        if (countryCodeElement && contactNumberElement) {
            countryCode = countryCodeElement.value;
            contactNumber = contactNumberElement.value;
        } else {
            const phoneElement = document.getElementById('phone');
            if (phoneElement) {
                contactNumber = phoneElement.value;
                countryCode = '+91';
            }
        }

        const resume = document.getElementById('resumeUpload')?.files[0];

        if (!email || !experience || !contactNumber || !resume) {
            alert('Please fill all fields and upload your resume');
            return;
        }

        console.log('Form submitted:', {
            email,
            experience,
            phone: countryCode + contactNumber,
            resume: resume.name
        });

        const applyModalElement = document.getElementById('applyModal');
        if (applyModalElement) {
            const applyModal = bootstrap.Modal.getInstance(applyModalElement);
            if (applyModal) {
                applyModal.hide();
            }
        }

        setTimeout(() => {
            const successModalElement = document.getElementById('successModal');
            if (successModalElement) {
                const successModal = new bootstrap.Modal(successModalElement);
                successModal.show();
            }
        }, 300);

        this.reset();
        const fileNameEl = document.getElementById('fileName');
        if (fileNameEl) {
            fileNameEl.textContent = '';
        }
    });
}
