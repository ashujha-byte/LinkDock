// Smooth scrolling for navbar links
const navLinks = document.querySelectorAll(".navbar a");
navLinks.forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();
        const targetId = this.getAttribute("href");
        if(targetId.startsWith("#")) {
            const targetSection = document.querySelector(targetId);
            if(targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth" });
            }
        }
        document.querySelector(".navbar").classList.remove("active");
    });
});

// Website Search Feature
const searchInput = document.getElementById("search");
searchInput.addEventListener("keyup", function(){
    let value = searchInput.value.toLowerCase();
    const modalLinks = document.querySelectorAll(".modal-content li");
    modalLinks.forEach(li => {
        let text = li.textContent.toLowerCase();
        li.style.display = text.includes(value) ? "flex" : "none";
    });
});

// Scroll Animation Engine
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.1 });
sections.forEach(section => observer.observe(section));

// Mobile Menu
const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");
if(menuBtn) {
    menuBtn.addEventListener("click", () => navbar.classList.toggle("active"));
}

// Back To Top Button
const topButton = document.getElementById("top-btn");
window.addEventListener("scroll", () => {
    topButton.style.display = window.scrollY > 400 ? "block" : "none";
});
topButton.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

// Modals Trigger Functions
function openCategoryModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }
}
function closeCategoryModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// --- NEWSLETTER FORM SUBMIT ENGINE (FIXED) ---
const newsletterForm = document.querySelector("#newsletter form");
if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(e){
        e.preventDefault();
        const emailInput = document.getElementById("news-letter-email");
        if(emailInput && emailInput.value.trim() !== "") {
          if(toast && toastMsg) {
    toastMsg.innerText = successMessage;
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";
    setTimeout(() => {
        toast.style.transform = "translateY(100px)";
        toast.style.opacity = "0";
    }, 3500);
}
            newsletterForm.reset(); // Subscribing ke baad input field clean ho jayegi
        }
    });
}

// --- DYNAMIC CONTACT US (FORMSPREE INTEGRATION FIXED) ---
const contactForm = document.querySelector("#contact form");
if (contactForm) {
    contactForm.addEventListener("submit", async function(e) {
        e.preventDefault(); // Default redirect rokne ke liye
        
        const submitBtn = contactForm.querySelector("button[type='submit']");
        const originalText = submitBtn.innerText;
        submitBtn.innerText = "Sending...";
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                if(toast && toastMsg) {
    toastMsg.innerText = successMessage;
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";
    setTimeout(() => {
        toast.style.transform = "translateY(100px)";
        toast.style.opacity = "0";
    }, 3500);
}
                contactForm.reset(); // Form fields reset karne ke liye
            } else {
                const data = await response.json();
                alert(data.errors ? data.errors.map(err => err.message).join(", ") : "Oops! There was a problem submitting your form.");
            }
        } catch (error) {
            alert("Network Error! Please try again later.");
        } finally {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }
    });
}

// --- AUTH MODAL CONTROLLER ---
const authNavBtn = document.getElementById("auth-nav-btn");
const authModal = document.getElementById("auth-modal");
const closeAuthBtn = document.getElementById("close-auth-btn");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

if(authNavBtn) authNavBtn.addEventListener("click", (e) => { e.preventDefault(); authModal.classList.add("active"); });
if(closeAuthBtn) closeAuthBtn.addEventListener("click", () => authModal.classList.remove("active"));

if(tabLogin && tabSignup) {
    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("active"); tabSignup.classList.remove("active");
        loginForm.classList.add("active"); signupForm.classList.remove("active");
    });
    tabSignup.addEventListener("click", () => {
        tabSignup.classList.add("active"); tabLogin.classList.remove("active");
        signupForm.classList.add("active"); loginForm.classList.remove("active");
    });
}

// Memory Containers
let currentUser = JSON.parse(localStorage.getItem('dock_user')) || null;
let favoriteLinks = JSON.parse(localStorage.getItem('dock_wishlist')) || [];

// Core Profile UI State Handler
// Upgraded Unified Identity UI Handler
function updateAuthUI() {
    const authStatusContainer = document.getElementById("auth-status-container");
    const wishlistNavLink = document.getElementById("wishlist-nav-link");
    const authNavBtn = document.getElementById("auth-nav-btn");
    const profilePanel = document.getElementById("user-profile-panel");

    if (currentUser) {
        // 1. Navbar State Configuration
        if(authNavBtn) {
            authNavBtn.innerHTML = `<i class="fa-solid fa-circle-user" style="color:var(--primary); font-size: 20px;"></i>`;
        }
        if(wishlistNavLink) wishlistNavLink.style.display = "inline-block";
        
        // 2. Main Page Profile Panel Visibility (FIXED)
        if(profilePanel) { 
            profilePanel.style.display = "block"; 
            profilePanel.classList.add("show"); 
        }
        
        // 3. Main Page Data Sync
        if(document.getElementById("profile-display-name")) document.getElementById("profile-display-name").innerText = currentUser.name;
        if(document.getElementById("profile-display-bio")) document.getElementById("profile-display-bio").innerText = currentUser.bio || "No bio added yet.";
        
        // 4. Dropdown Menu Data Sync
        if(document.getElementById("profile-display-name-dropdown")) document.getElementById("profile-display-name-dropdown").innerText = currentUser.name;
        if(document.getElementById("profile-display-bio-dropdown")) document.getElementById("profile-display-bio-dropdown").innerText = currentUser.bio || "Active Subscriber";
        
        // 5. Image Avatars Alignment Override (Main + Dropdown)
        const mainPic = document.getElementById("profile-display-pic");
        const dropdownPic = document.getElementById("dropdown-display-pic");
        
        if(currentUser.photo) {
            if(mainPic) mainPic.src = currentUser.photo;
            if(dropdownPic) dropdownPic.src = currentUser.photo;
        }

        // Main Page Image Border clean settings
        if(mainPic) {
            mainPic.style.border = "none";
            mainPic.style.boxShadow = "none";
            mainPic.style.outline = "none";
        }

        // 6. Logout Operational Bindings
        const logoutBtn = document.getElementById("logout-trigger-btn");
        if(logoutBtn) {
            logoutBtn.addEventListener("click", (e) => {
                e.preventDefault();
                localStorage.removeItem('dock_user');
                currentUser = null;
                window.location.reload();
            });
        }
        renderWishlist();
    } else {
        // Logged-out State logic
        if(authNavBtn) {
            authNavBtn.innerHTML = `<i class="fa-solid fa-circle-user" style="font-size: 20px;"></i>`;
        }
        if(wishlistNavLink) wishlistNavLink.style.display = "none";
        if(profilePanel) { 
            profilePanel.style.display = "none"; 
            profilePanel.classList.remove("show"); 
        }
    }
}
// Form Interceptors
if(loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        currentUser = { name: "Ashu Kumar Jha", bio: "UI/UX Architecture Designer & Developer" };
        localStorage.setItem('dock_user', JSON.stringify(currentUser));
        authModal.classList.remove("active");
        updateAuthUI();
    });
}

// Wishlist Renderer
// --- WISHLIST MODAL NAVIGATION ENGINE ---
const wishlistNavLink = document.getElementById("wishlist-nav-link");
if (wishlistNavLink) {
    wishlistNavLink.addEventListener("click", (e) => {
        e.preventDefault(); // Default scrolling block
        openCategoryModal('wishlist-modal'); // Wishlist popup open hoga
    });
}

// Updated Dynamic Wishlist Architecture Handler
function renderWishlist() {
    const wishlistGrid = document.getElementById("wishlist-grid-box");
    if (!wishlistGrid) return;

    wishlistGrid.innerHTML = "";
    
    // Agar wishlist empty hai toh message display hoga
    if (favoriteLinks.length === 0) {
        wishlistGrid.innerHTML = `<p style="color: var(--gray); grid-column: 1/-1; text-align: center; padding: 20px;">No bookmarks added yet. Star some links to view them here! ⭐</p>`;
        return;
    }

    // Bookmarked items loading loop
    favoriteLinks.forEach((link, index) => {
        const li = document.createElement("li");
        li.style.background = "var(--card)";
        li.style.border = "1px solid var(--border)";
        li.style.padding = "15px";
        li.style.borderRadius = "10px";
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        
        li.innerHTML = `<a href="${link.url}" target="_blank" style="text-decoration: none; font-weight: 600; color: #fff;">${link.title}</a>
                        <button onclick="removeFromWishlist(${index})" style="background:none; border:none; cursor:pointer; font-size:16px; color:#ff4a4a;">❌</button>`;
        wishlistGrid.appendChild(li);
    });
}

// Global Bookmark System Integration
document.addEventListener("click", function(e) {
    if(e.target && e.target.classList.contains("favorite")) {
        if(!currentUser) {
            alert("Please login first to bookmark items!");
            return;
        }
        const parentLi = e.target.closest("li");
        const anchor = parentLi.querySelector("a");
        const linkData = { title: anchor.innerText, url: anchor.getAttribute("href") };
        
        const existsIndex = favoriteLinks.findIndex(item => item.url === linkData.url);
        if(existsIndex > -1) {
            favoriteLinks.splice(existsIndex, 1);
            e.target.classList.remove("active");
        } else {
            favoriteLinks.push(linkData);
            e.target.classList.add("active");
        }
        localStorage.setItem('dock_wishlist', JSON.stringify(favoriteLinks));
        renderWishlist();
    }
});

function removeFromWishlist(index) {
    favoriteLinks.splice(index, 1);
    localStorage.setItem('dock_wishlist', JSON.stringify(favoriteLinks));
    renderWishlist();
}

document.addEventListener("DOMContentLoaded", () => {
    updateAuthUI();
    const year = document.getElementById("year");
    if(year) year.textContent = new Date().getFullYear();
});
// Dropdown toggle system handle
document.addEventListener("click", function(e) {
    const dropdownMenu = document.getElementById("profile-dropdown-menu");
    const authNavBtn = document.getElementById("auth-nav-btn");
    
    if(!dropdownMenu) return;

    if (authNavBtn && authNavBtn.contains(e.target)) {
        e.preventDefault();
        if (currentUser) {
            // Logged in hai toh options dropdown toggles khulega
            dropdownMenu.classList.toggle("active");
        } else {
            // Logged out hai toh sidha Auth login frame overlay open hoga
            openCategoryModal('auth-modal');
        }
    } else if (!dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove("active");
    }
});

// Mocking Google Identity Authentication Hook Click Handler
// --- FIXED GOOGLE IDENTITY AUTHENTICATION HOOK CLICK HANDLER ---
const googleLoginMockBtn = document.getElementById("google-login-mock-btn");
if(googleLoginMockBtn) {
    googleLoginMockBtn.addEventListener("click", () => {
        // 1. Data Object Create & Save
        currentUser = {
            name: "Ashu Kumar Jha",
            bio: "Google Verified Developer Profile",
            photo: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        };
        localStorage.setItem('dock_user', JSON.stringify(currentUser));
        
        // 2. Close the modal frame overlays smoothly
        const authModal = document.getElementById("auth-modal");
        if(authModal) {
            authModal.classList.remove("active");
            document.body.style.overflow = 'auto';
        }
        
        // 3. Trigger UI Render immediately so profile block shows up instantly
        updateAuthUI();

        // 4. Slide in the Premium Toast Custom Notification
        const toast = document.getElementById("custom-toast");
        const toastMsg = document.getElementById("toast-message");
        if(toast && toastMsg) {
            toastMsg.innerText = "Authenticated via Google successfully! Welcome back, Ashu Jha.";
            toast.style.transform = "translateY(0)";
            toast.style.opacity = "1";
            
            setTimeout(() => {
                toast.style.transform = "translateY(100px)";
                toast.style.opacity = "0";
            }, 3500);
        }
    });
}
// Redirect Dropdown Action Actions to Modal Controllers
const viewWishlistBtn = document.getElementById("view-wishlist-dropdown-btn");
if(viewWishlistBtn) {
    viewWishlistBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openCategoryModal('wishlist-modal');
    });
}

const logoutTriggerBtn = document.getElementById("logout-trigger-btn");
if(logoutTriggerBtn) {
    logoutTriggerBtn.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem('dock_user');
        currentUser = null;
        alert("Session cleared securely.");
        window.location.reload();
    });
}