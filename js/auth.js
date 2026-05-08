import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, runTransaction } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Consolidating config to avoid CORS/Module loading issues on local files
const firebaseConfig = {
    apiKey: "AIzaSyCMt_HUAc3XRC6ePLzUHvgGPf-8xjFbetU",
    authDomain: "vastravybe.firebaseapp.com",
    projectId: "vastravybe",
    storageBucket: "vastravybe.firebasestorage.app",
    messagingSenderId: "31602379652",
    appId: "1:31602379652:web:a55adba35850eb9599abd1",
    measurementId: "G-NTQZ3JJ0FD"
};

const emailJsConfig = {
    publicKey: "EbCCjENCgzV19oFWz",
    serviceId: "service_qnxn8d8",
    templateId: "template_h6jhfp8"
};

let app, auth, db;

console.log("Auth.js loading...");

try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    console.log("Firebase initialized successfully.");
} catch (error) {
    console.error("Firebase initialization failed:", error);
}

export { db, auth };

// Global Auth State Handler
if (auth) {
    onAuthStateChanged(auth, async (user) => {
        const userInfo = document.getElementById('user-info');
        const loginLink = document.getElementById('nav-login');
        const regLink = document.getElementById('nav-register');

        if (user) {
            if (userInfo) {
                userInfo.style.display = 'flex';
                let firstName = "User";
                if (db) {
                    try {
                        const mappingDoc = await getDoc(doc(db, "uidMapping", user.uid));
                        if (mappingDoc.exists()) {
                            const customId = mappingDoc.data().customId;
                            const userDoc = await getDoc(doc(db, "users", customId));
                            if (userDoc.exists()) firstName = userDoc.data().firstName;
                        }
                    } catch(err) {
                        console.error("Error fetching name:", err);
                    }
                }
                document.getElementById('user-name').innerHTML = `<a href="account.html" style="color: inherit; text-decoration: none;">Hii ${firstName}</a>`;
                if (loginLink) loginLink.style.display = 'none';
                if (regLink) regLink.style.display = 'none';
            }
        } else {
            if (userInfo) userInfo.style.display = 'none';
            if (loginLink) loginLink.style.display = 'inline-block';
            if (regLink) regLink.style.display = 'inline-block';
        }
    });
}

// Logout
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn && auth) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        signOut(auth).then(() => {
            alert("Logged out successfully");
            window.location.reload();
        });
    });
}

// Login Flow
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log("Login attempt...");
        
        if (!auth) {
            alert("Firebase not initialized. Please ensure you are running this on a server (like Live Server).");
            return;
        }

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorMsg = document.getElementById('login-error');
        const btn = document.getElementById('btn-login');

        btn.innerText = "Logging in...";
        signInWithEmailAndPassword(auth, email, password)
            .then(() => {
                window.location.href = "index.html";
            })
            .catch((error) => {
                errorMsg.style.display = 'block';
                errorMsg.innerText = "Error: " + error.message;
                btn.innerText = "Login";
            });
    });
}

// Forgot Password Flow
const forgotPasswordTrigger = document.getElementById('forgot-password-trigger');
const backToLogin = document.getElementById('back-to-login');
const forgotPasswordForm = document.getElementById('forgot-password-form');

if (forgotPasswordTrigger && loginForm && forgotPasswordForm) {
    forgotPasswordTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        document.querySelector('.auth-box h2').innerText = "Reset Password";
        document.querySelector('.subtitle').innerText = "We'll send you a recovery link";
        forgotPasswordForm.style.display = 'block';
    });

    backToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        forgotPasswordForm.style.display = 'none';
        document.querySelector('.auth-box h2').innerText = "Welcome Back";
        document.querySelector('.subtitle').innerText = "Log in to your Vastravybe account";
        loginForm.style.display = 'block';
    });

    forgotPasswordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!auth) { alert("Firebase not initialized."); return; }

        const resetEmail = document.getElementById('reset-email').value;
        const resetErrorMsg = document.getElementById('reset-error');
        const btnReset = document.getElementById('btn-reset');

        btnReset.innerText = "Sending...";
        sendPasswordResetEmail(auth, resetEmail)
            .then(() => {
                alert("Password reset email sent! Check your inbox.");
                btnReset.innerText = "Send Reset Link";
                backToLogin.click();
            })
            .catch((error) => {
                resetErrorMsg.style.display = 'block';
                resetErrorMsg.innerText = "Error: " + error.message;
                btnReset.innerText = "Send Reset Link";
            });
    });
}

// Registration Flow
const registerForm = document.getElementById('register-form');
const otpForm = document.getElementById('otp-form');
let generatedOTP = "";
let pendingUserData = null;

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-register');
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        pendingUserData = {
            fname: document.getElementById('fname').value,
            lname: document.getElementById('lname').value,
            email: document.getElementById('email').value,
            mobile: document.getElementById('mobile').value,
            password: password
        };

        generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
        btn.innerText = "Sending OTP...";
        btn.disabled = true;

        const templateParams = {
            to_email: pendingUserData.email,
            email: pendingUserData.email,
            to_name: pendingUserData.fname,
            otp: generatedOTP
        };

        if (window.emailjs) {
            emailjs.send(emailJsConfig.serviceId, emailJsConfig.templateId, templateParams, emailJsConfig.publicKey)
                .then(() => {
                    alert("OTP sent to your email!");
                    registerForm.style.display = 'none';
                    otpForm.style.display = 'block';
                    document.getElementById('otp-input').focus();
                }, (error) => {
                    alert("EmailJS Error: " + error.text);
                    btn.innerText = "Send OTP";
                    btn.disabled = false;
                });
        } else {
            alert("EmailJS not loaded.");
            btn.innerText = "Send OTP";
            btn.disabled = false;
        }
    });
}

if (otpForm) {
    otpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userInput = document.getElementById('otp-input').value;
        const btn = document.getElementById('btn-verify');

        if (userInput === generatedOTP) {
            btn.innerText = "Registering...";
            if (!auth) { alert("Firebase not initialized."); return; }

            createUserWithEmailAndPassword(auth, pendingUserData.email, pendingUserData.password)
                .then((userCredential) => {
                    const user = userCredential.user;
                    if (db) {
                        const counterRef = doc(db, "metadata", "userCounter");
                        const mappingRef = doc(db, "uidMapping", user.uid);
                        
                        runTransaction(db, async (transaction) => {
                            const counterDoc = await transaction.get(counterRef);
                            let currentCount = 0;
                            if (counterDoc.exists()) currentCount = counterDoc.data().count;
                            
                            const newCount = currentCount + 1;
                            const customUserId = "id" + newCount;
                            const userRef = doc(db, "users", customUserId);
                            
                            transaction.set(counterRef, { count: newCount });
                            transaction.set(mappingRef, { customId: customUserId });
                            transaction.set(userRef, {
                                userId: customUserId,
                                firebaseUid: user.uid,
                                firstName: pendingUserData.fname,
                                lastName: pendingUserData.lname,
                                email: pendingUserData.email,
                                mobile: pendingUserData.mobile,
                                createdAt: new Date().toISOString(),
                                orderCount: 0
                            });
                        }).then(() => {
                            alert("Registration successful!");
                            window.location.href = "index.html";
                        }).catch((err) => {
                            alert("Database Error: " + err.message);
                            window.location.href = "index.html";
                        });
                    }
                })
                .catch((error) => {
                    alert("Firebase Error: " + error.message);
                    btn.innerText = "Verify & Register";
                });
        } else {
            alert("Invalid OTP.");
        }
    });
}

window.getUserProfile = async function() {
    if (!auth || !auth.currentUser || !db) return null;
    try {
        const mappingDoc = await getDoc(doc(db, "uidMapping", auth.currentUser.uid));
        if (mappingDoc.exists()) {
            const customId = mappingDoc.data().customId;
            const userDoc = await getDoc(doc(db, "users", customId));
            return userDoc.exists() ? userDoc.data() : null;
        }
    } catch (err) { console.error("Error getting profile:", err); }
    return null;
};
