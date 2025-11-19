 // Course Data - 20+ courses
        const courses = [
            {
                id: 1,
                title: "Complete Web Development",
                description: "Master HTML, CSS, JavaScript, React, Node.js, and more!",
                image: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 89.99,
                category: "web",
                instructor: {
                    name: "Alex Johnson",
                    title: "Senior Web Developer",
                    experience: "With over 10 years of experience in the industry",
                    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80"
                }
            },
            {
                id: 2,
                title: "iOS & Android App Development",
                description: "Build native and cross-platform mobile applications",
                image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
                price: 94.99,
                category: "app",
                instructor: {
                    name: "Sarah Williams",
                    title: "Mobile App Specialist",
                    experience: "8 years of experience in mobile development",
                    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1076&q=80"
                }
            },
            {
                id: 3,
                title: "Data Science & Machine Learning",
                description: "Learn Python, Pandas, NumPy, Matplotlib, and Scikit-learn",
                image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1168&q=80",
                price: 99.99,
                category: "ai",
                instructor: {
                    name: "Michael Chen",
                    title: "Data Scientist",
                    experience: "PhD in Machine Learning with 7 years industry experience",
                    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                }
            },
            {
                id: 4,
                title: "Cybersecurity Fundamentals",
                description: "Learn how to protect systems from cyber threats",
                image: "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 84.99,
                category: "cyber",
                instructor: {
                    name: "David Miller",
                    title: "Cybersecurity Expert",
                    experience: "12 years in network security and ethical hacking",
                    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                }
            },
            {
                id: 5,
                title: "UX/UI Design Masterclass",
                description: "Create beautiful and user-friendly interfaces",
                image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 79.99,
                category: "design",
                instructor: {
                    name: "Emily Rodriguez",
                    title: "Lead UX Designer",
                    experience: "Award-winning designer with 9 years of experience",
                    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=761&q=80"
                }
            },
            {
                id: 6,
                title: "Digital Marketing Strategy",
                description: "Learn SEO, social media, and content marketing",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1115&q=80",
                price: 74.99,
                category: "business",
                instructor: {
                    name: "Jessica Taylor",
                    title: "Marketing Director",
                    experience: "10+ years helping brands grow online",
                    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80"
                }
            },
            {
                id: 7,
                title: "Blockchain & Cryptocurrency Fundamentals",
                description: "Understand blockchain technology and crypto markets",
                image: "https://images.unsplash.com/photo-1620336655055-bd87ca8f1370?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1331&q=80",
                price: 89.99,
                category: "crypto",
                instructor: {
                    name: "Robert Wilson",
                    title: "Blockchain Developer",
                    experience: "Early crypto adopter and blockchain developer",
                    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
                }
            },
            {
                id: 8,
                title: "Algorithmic Trading Strategies",
                description: "Learn to build automated trading systems",
                image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
                price: 109.99,
                category: "trading",
                instructor: {
                    name: "James Anderson",
                    title: "Quantitative Analyst",
                    experience: "Former hedge fund quant with 15 years experience",
                    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80"
                }
            },
            {
                id: 9,
                title: "Python for Finance",
                description: "Use Python for financial analysis and algorithmic trading",
                image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 94.99,
                category: "trading",
                instructor: {
                    name: "Lisa Brown",
                    title: "Financial Analyst",
                    experience: "CFA with expertise in Python for finance",
                    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1076&q=80"
                }
            },
            {
                id: 10,
                title: "Advanced React & Redux",
                description: "Master advanced React patterns and state management",
                image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 79.99,
                category: "web",
                instructor: {
                    name: "Daniel Kim",
                    title: "Frontend Architect",
                    experience: "Building complex React applications for 6 years",
                    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                }
            },
            {
                id: 11,
                title: "Node.js Backend Development",
                description: "Build scalable server-side applications with Node.js",
                image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
                price: 89.99,
                category: "web",
                instructor: {
                    name: "Maria Garcia",
                    title: "Backend Developer",
                    experience: "Specializing in Node.js and microservices architecture",
                    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80"
                }
            },
            {
                id: 12,
                title: "SwiftUI for iOS Development",
                description: "Create beautiful iOS apps with SwiftUI",
                image: "https://images.unsplash.com/photo-1607252650355-f7fd5380a6a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 84.99,
                category: "app",
                instructor: {
                    name: "Chris Thompson",
                    title: "iOS Developer",
                    experience: "Published 20+ apps on the App Store",
                    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                }
            },
            {
                id: 13,
                title: "Android Kotlin Development",
                description: "Build modern Android apps with Kotlin",
                image: "https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1076&q=80",
                price: 84.99,
                category: "app",
                instructor: {
                    name: "Sophia Lee",
                    title: "Android Engineer",
                    experience: "8 years of Android development experience",
                    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1076&q=80"
                }
            },
            {
                id: 14,
                title: "Deep Learning with TensorFlow",
                description: "Master deep learning algorithms with TensorFlow",
                image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 99.99,
                category: "ai",
                instructor: {
                    name: "Andrew Zhang",
                    title: "AI Researcher",
                    experience: "PhD in Computer Vision and Deep Learning",
                    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                }
            },
            {
                id: 15,
                title: "Ethical Hacking & Penetration Testing",
                description: "Learn to find and fix security vulnerabilities",
                image: "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 109.99,
                category: "cyber",
                instructor: {
                    name: "Kevin Martin",
                    title: "Security Consultant",
                    experience: "Certified Ethical Hacker with 10 years experience",
                    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
                }
            },
            {
                id: 16,
                title: "Figma UI/UX Design",
                description: "Master interface design and prototyping with Figma",
                image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
                price: 74.99,
                category: "design",
                instructor: {
                    name: "Olivia Parker",
                    title: "Product Designer",
                    experience: "Designing user experiences for Fortune 500 companies",
                    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80"
                }
            },
            {
                id: 17,
                title: "Day Trading Strategies",
                description: "Learn proven day trading techniques and risk management",
                image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
                price: 119.99,
                category: "trading",
                instructor: {
                    name: "Mark Taylor",
                    title: "Professional Trader",
                    experience: "15 years trading stocks, forex, and commodities",
                    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80"
                }
            },
            {
                id: 18,
                title: "NFT & Metaverse Development",
                description: "Create and deploy NFTs and metaverse experiences",
                image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
                price: 94.99,
                category: "crypto",
                instructor: {
                    name: "Rachel Green",
                    title: "Web3 Developer",
                    experience: "Building blockchain applications since 2017",
                    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1076&q=80"
                }
            },
            {
                id: 19,
                title: "Business Analytics with Excel",
                description: "Master data analysis and visualization with Excel",
                image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
                price: 69.99,
                category: "business",
                instructor: {
                    name: "Brian Clark",
                    title: "Business Analyst",
                    experience: "Helping businesses make data-driven decisions for 12 years",
                    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                }
            },
            {
                id: 20,
                title: "Cloud Computing with AWS",
                description: "Learn to deploy and manage applications on AWS",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80",
                price: 89.99,
                category: "web",
                instructor: {
                    name: "Thomas Wilson",
                    title: "Cloud Architect",
                    experience: "AWS Solutions Architect with 8 certifications",
                    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
                }
            }
        ];

        // Page Navigation
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show the selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation active state
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Load courses if on courses page
            if (pageId === 'courses') {
                loadCourses();
            }
            
            // Animate progress bar on course detail page
            if (pageId === 'course-detail') {
                setTimeout(() => {
                    const progressBar = document.getElementById('course-progress');
                    progressBar.style.width = '65%';
                }, 300);
            }
        }

        // Load courses into the courses page
        function loadCourses() {
            const coursesContainer = document.getElementById('courses-container');
            coursesContainer.innerHTML = '';
            
            courses.forEach((course, index) => {
                const courseCard = document.createElement('div');
                courseCard.className = 'course-card';
                courseCard.style.animationDelay = `${index * 0.1}s`;
                
                courseCard.innerHTML = `
                    <div class="course-img">
                        <img src="${course.image}" alt="${course.title}">
                    </div>
                    <div class="course-content">
                        <h3>${course.title}</h3>
                        <p>${course.description}</p>
                        <div class="course-meta">
                            <span class="course-price">$${course.price}</span>
                            <a href="#" class="btn" onclick="showCourseDetail(${index})">View Course</a>
                        </div>
                    </div>
                `;
                
                coursesContainer.appendChild(courseCard);
            });
            
            // Add animation to cards
            setTimeout(() => {
                document.querySelectorAll('.course-card').forEach(card => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            }, 100);
        }

        // Show course detail
        function showCourseDetail(index) {
            const course = courses[index];
            
            // Update course detail page
            document.getElementById('course-title').textContent = course.title;
            document.getElementById('course-subtitle').textContent = course.description;
            document.getElementById('course-detail-img').src = course.image;
            document.getElementById('course-description').textContent = course.description;
            document.getElementById('course-price').textContent = `$${course.price}`;
            document.getElementById('instructor-img').src = course.instructor.image;
            document.getElementById('instructor-name').textContent = course.instructor.name;
            document.getElementById('instructor-title').textContent = course.instructor.title;
            document.getElementById('instructor-exp').textContent = course.instructor.experience;
            
            // Show the course detail page
            showPage('course-detail');
        }

        // Sticky Navigation
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Mobile Menu Toggle
        document.getElementById('menu-toggle').addEventListener('click', function() {
            document.getElementById('nav-links').classList.toggle('active');
        });

        // Form Validation
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Name validation
            const name = document.getElementById('name');
            const nameError = document.getElementById('nameError');
            if (name.value.trim() === '') {
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameError.style.display = 'none';
            }
            
            // Email validation
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }
            
            // Message validation
            const message = document.getElementById('message');
            const messageError = document.getElementById('messageError');
            if (message.value.trim() === '') {
                messageError.style.display = 'block';
                isValid = false;
            } else {
                messageError.style.display = 'none';
            }
            
            if (isValid) {
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
            }
        });

        // Category filtering
        document.querySelectorAll('.category-btn').forEach(button => {
            button.addEventListener('click', function() {
                document.querySelectorAll('.category-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                filterCourses(category);
            });
        });

        // Filter courses by category
        function filterCourses(category) {
            const coursesContainer = document.getElementById('courses-container');
            coursesContainer.innerHTML = '';
            
            let filteredCourses = courses;
            if (category !== 'all') {
                filteredCourses = courses.filter(course => course.category === category);
            }
            
            filteredCourses.forEach((course, index) => {
                const courseCard = document.createElement('div');
                courseCard.className = 'course-card';
                courseCard.style.animationDelay = `${index * 0.1}s`;
                
                courseCard.innerHTML = `
                    <div class="course-img">
                        <img src="${course.image}" alt="${course.title}">
                    </div>
                    <div class="course-content">
                        <h3>${course.title}</h3>
                        <p>${course.description}</p>
                        <div class="course-meta">
                            <span class="course-price">$${course.price}</span>
                            <a href="#" class="btn" onclick="showCourseDetail(${courses.indexOf(course)})">View Course</a>
                        </div>
                    </div>
                `;
                
                coursesContainer.appendChild(courseCard);
            });
            
            // Add animation to cards
            setTimeout(() => {
                document.querySelectorAll('.course-card').forEach(card => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            }, 100);
        }

        // Ripple effect for buttons
        document.querySelectorAll('.btn.ripple').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const x = e.clientX - e.target.getBoundingClientRect().left;
                const y = e.clientY - e.target.getBoundingClientRect().top;
                
                const ripples = document.createElement('span');
                ripples.classList.add('ripple-effect');
                ripples.style.left = x + 'px';
                ripples.style.top = y + 'px';
                this.appendChild(ripples);
                
                setTimeout(() => {
                    ripples.remove();
                }, 600);
            });
        });

        // Animate elements on scroll
        function animateOnScroll() {
            const elements = document.querySelectorAll('.course-card, .team-card, .info-card');
            
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                
                if (elementPosition < screenPosition) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
            });
        }

        // Initialize animation on scroll
        window.addEventListener('scroll', animateOnScroll);
        // Trigger once on load
        window.addEventListener('load', animateOnScroll);