        // Dropdowns navegación
        document.querySelectorAll('.nav-toggle-dropdown').forEach(toggle => {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                const submenu = this.nextElementSibling;
                if (submenu && submenu.classList.contains('nav-submenu')) {
                    submenu.classList.toggle('active');
                    // Cerrar otros submenús
                    document.querySelectorAll('.nav-submenu').forEach(menu => {
                        if (menu !== submenu) {
                            menu.classList.remove('active');
                        }
                    });
                }
            });
        });

        // Cerrar dropdowns al hacer clic en links
        document.querySelectorAll('.nav-submenu a').forEach(link => {
            link.addEventListener('click', () => {
                document.querySelectorAll('.nav-submenu').forEach(menu => {
                    menu.classList.remove('active');
                });
                navMenu.classList.remove('active');
            });
        });

        // Menú móvil
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en link
        document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
        
        // Scroll suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href !== '#!') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const offset = 80;
                        const targetPosition = target.offsetTop - offset;
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
        
        // Formulario
        document.getElementById('tasacion-form').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const form = e.target;
            const submitBtn = form.querySelector('.btn-submit');
            const messageDiv = document.getElementById('form-message');
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            
            const formData = new FormData(form);
            
            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                
                const data = await response.json();
                
                if (data.success) {
                    messageDiv.className = 'form-message success';
                    messageDiv.textContent = '¡Tasación enviada! Te contactaremos en menos de 2 minutos.';
                    messageDiv.style.display = 'block';
                    form.reset();
                } else {
                    throw new Error('Error');
                }
            } catch (error) {
                messageDiv.className = 'form-message error';
                messageDiv.textContent = 'Error al enviar. Llámanos al 624 214 917';
                messageDiv.style.display = 'block';
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Solicitar Tasación Gratis';
                
                setTimeout(() => {
                    messageDiv.style.display = 'none';
                }, 5000);
            }
        });