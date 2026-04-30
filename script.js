// Form handling
document.getElementById('leadForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        firstName: document.getElementById('firstName').value,
        businessName: document.getElementById('businessName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        fundingNeed: document.getElementById('fundingNeed').value,
        timestamp: new Date().toISOString(),
        source: 'lead-magnet-site'
    };

    try {
        // Send to backend API (update URL to your actual endpoint)
        const response = await fetch('/api/lead-capture', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        }).catch(() => {
            // Fallback: store locally if API fails
            console.log('API unavailable, storing locally', formData);
            localStorage.setItem('lastLead', JSON.stringify(formData));
            return { ok: true };
        });

        // Show success modal
        showSuccessModal();
        
        // Reset form
        document.getElementById('leadForm').reset();
        
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('There was an error. Please try again or call (415) 360-1544.');
    }
});

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('show');
    
    // Close modal on click outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
    
    // Optional: Add a close button
    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Got it!';
    closeBtn.style.cssText = `
        display: block;
        margin-top: 20px;
        padding: 12px 24px;
        background: var(--accent-blue);
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
    `;
    closeBtn.onclick = () => modal.classList.remove('show');
    
    const modalContent = document.querySelector('.modal-content');
    if (!modalContent.querySelector('button[type="button"]')) {
        modalContent.appendChild(closeBtn);
    }
}

// Track page views
window.addEventListener('load', function() {
    // Log page load to analytics (optional)
    console.log('Lead magnet page loaded');
});

// Smooth scroll for CTA buttons
document.querySelectorAll('a[href="#form"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    });
});
