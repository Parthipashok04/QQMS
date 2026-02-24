document.addEventListener('DOMContentLoaded', () => {
    // Tab switching logic
    window.showForm = function (type) {
        document.querySelectorAll('.auth-form, .tab-btn').forEach(el => el.classList.remove('active'));
        if (type === 'signin') {
            document.getElementById('signin-form').classList.add('active');
            document.querySelectorAll('.tab-btn')[0].classList.add('active');
        } else {
            document.getElementById('signup-form').classList.add('active');
            document.querySelectorAll('.tab-btn')[1].classList.add('active');
        }
    };

    // Signup Form Submission
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const inputs = signupForm.querySelectorAll('input, select');
            const data = {
                action: 'signup',
                fullname: inputs[0].value,
                username: inputs[1].value,
                role: inputs[2].value,
                password: inputs[3].value
            };

            try {
                const response = await fetch('../api/auth.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();
                alert(result.message);
                if (result.status === 'success') {
                    showForm('signin');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred during signup.');
            }
        });
    }

    // Signin Form Submission
    const signinForm = document.getElementById('signin-form');
    if (signinForm) {
        signinForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const inputs = signinForm.querySelectorAll('input');
            const data = {
                action: 'login',
                username: inputs[0].value,
                password: inputs[1].value
            };

            try {
                const response = await fetch('../api/auth.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();

                if (result.status === 'success') {
                    // Store user data in session storage or cookie
                    sessionStorage.setItem('user_role', result.role);
                    sessionStorage.setItem('user_id', result.user_id);

                    // Redirect based on role
                    if (result.role === 'admin') {
                        window.location.href = '../admin-dashboard.html';
                    } else if (result.role === 'instructor') {
                        window.location.href = '../instructor-dashboard.html';
                    } else {
                        window.location.href = 'student-dashboard.html';
                    }
                } else {
                    alert(result.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred during login.');
            }
        });
    }
});
