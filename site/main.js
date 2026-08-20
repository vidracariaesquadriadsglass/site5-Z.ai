/* RESET E BASE */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
    --primary: #0a2e52; /* Azul-marinho profundo */
    --secondary: #1a5276; /* Azul-petróleo */
    --accent: #c9a84c; /* Dourado champanhe */
    --white: #ffffff;
    --light-gray: #f4f6f8;
    --text-dark: #333333;
    --text-light: #666666;
    --transition: all 0.3s ease;
}
body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: var(--text-dark); line-height: 1.6; background-color: var(--white); overflow-x: hidden; }
a { text-decoration: none; color: inherit; transition: var(--transition); }
ul { list-style: none; }
img { max-width: 100%; display: block; }

/* UTILITÁRIOS */
.container { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.section-title { font-size: 2rem; color: var(--primary); text-align: center; margin-bottom: 40px; position: relative; font-weight: 700; }
.section-title::after { content: ''; display: block; width: 80px; height: 4px; background: var(--accent); margin: 15px auto 0; border-radius: 2px; }
.btn-primary { display: inline-block; background: var(--accent); color: var(--primary); padding: 15px 30px; border-radius: 8px; font-weight: 700; font-size: 1.1rem; transition: var(--transition); border: none; cursor: pointer; }
.btn-primary:hover { background: #b8943f; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(201, 168, 76, 0.3); }
.btn-secondary { display: inline-block; background: transparent; color: var(--white); padding: 15px 30px; border-radius: 8px; font-weight: 700; font-size: 1.1rem; border: 2px solid var(--white); transition: var(--transition); }
.btn-secondary:hover { background: var(--white); color: var(--primary); }

/* HEADER */
.header { background: var(--primary); padding: 15px 0; position: sticky; top: 0; z-index: 1000; box-shadow: 0 2px 10px rgba(0,0,0,0.2); }
.header-content { display: flex; justify-content: space-between; align-items: center; }
.logo { font-size: 1.5rem; font-weight: 800; color: var(--white); }
.logo span { color: var(--accent); }
.nav-menu { display: flex; gap: 25px; align-items: center; }
.nav-menu a { color: var(--white); font-weight: 500; font-size: 0.95rem; }
.nav-menu a:hover { color: var(--accent); }
.menu-toggle { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; }
.menu-toggle span { width: 28px; height: 3px; background: var(--white); border-radius: 2px; transition: var(--transition); }

/* HERO */
.hero { background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%); color: var(--white); padding: 100px 0; text-align: center; }
.hero-subtitle { font-size: 1.2rem; color: var(--accent); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600; }
.hero-title { font-size: 2.8rem; font-weight: 800; margin-bottom: 20px; line-height: 1.2; max-width: 900px; margin-left: auto; margin-right: auto; }
.hero-desc { font-size: 1.1rem; max-width: 700px; margin: 0 auto 40px; opacity: 0.9; }
.hero-buttons { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }

/* ABOUT */
.about { padding: 80px 0; background: var(--light-gray); }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
.about-text p { margin-bottom: 20px; color: var(--text-light); text-align: justify; }
.about-map { width: 100%; height: 350px; border-radius: 12px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
.about-map iframe { width: 100%; height: 100%; border: 0; }

/* FEATURES / SERVICES */
.features { padding: 80px 0; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; }
.feature-card { background: var(--white); padding: 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border-bottom: 4px solid transparent; transition: var(--transition); }
.feature-card:hover { transform: translateY(-5px); border-bottom-color: var(--accent); box-shadow: 0 8px 25px rgba(0,0,0,0.1); }
.feature-card h3 { color: var(--primary); font-size: 1.3rem; margin-bottom: 15px; }
.feature-card p { color: var(--text-light); font-size: 0.95rem; }

/* SEO CONTENT */
.seo-section { padding: 80px 0; background: var(--light-gray); }
.seo-content-text h3 { color: var(--primary); margin: 30px 0 15px; font-size: 1.3rem; }
.seo-content-text p { color: var(--text-light); margin-bottom: 15px; text-align: justify; }
.seo-content-text ul { padding-left: 20px; margin-bottom: 20px; }
.seo-content-text ul li { list-style: disc; color: var(--text-light); margin-bottom: 8px; }
.seo-content-text a { color: var(--secondary); font-weight: 700; }
.seo-content-text a:hover { color: var(--accent); }

/* INTERLINKING */
.interlinking { padding: 40px 0; background-color: #fff; }
.interlinking-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
.interlinking-card { background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid var(--primary); transition: var(--transition); }
.interlinking-card:hover { background: #eef2f5; }
.interlinking-card a { color: var(--primary); font-weight: 600; }

/* FOOTER */
.footer { background: var(--primary); color: var(--white); padding: 60px 0 20px; }
.footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; margin-bottom: 40px; }
.footer h4 { color: var(--accent); margin-bottom: 20px; font-size: 1.2rem; }
.footer p, .footer li { color: #ccc; font-size: 0.95rem; margin-bottom: 10px; }
.footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; text-align: center; color: #aaa; font-size: 0.9rem; }

/* LEGAL PAGES */
.legal-content { padding: 80px 0; min-height: 60vh; }
.legal-content h1 { font-size: 2.2rem; color: var(--primary); margin-bottom: 30px; text-align: center; }
.legal-content h2 { font-size: 1.5rem; color: var(--secondary); margin: 40px 0 15px; }
.legal-content p { color: var(--text-light); margin-bottom: 15px; text-align: justify; }

/* WHATSAPP FLOAT */
.whatsapp-float { position: fixed; bottom: 25px; right: 25px; width: 60px; height: 60px; background: #25d366; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.2); z-index: 9999; transition: var(--transition); }
.whatsapp-float:hover { transform: scale(1.1); background: #1fb855; }
.whatsapp-float svg { width: 35px; height: 35px; fill: var(--white); }

/* RESPONSIVO */
@media (max-width: 992px) {
    .about-grid { grid-template-columns: 1fr; }
    .hero-title { font-size: 2.2rem; }
}
@media (max-width: 768px) {
    .nav-menu { position: fixed; top: 0; right: -100%; width: 70%; height: 100vh; background: var(--primary); flex-direction: column; justify-content: center; transition: var(--transition); z-index: 1001; }
    .nav-menu.active { right: 0; }
    .menu-toggle { display: flex; z-index: 1002; }
    .hero { padding: 60px 0; }
    .hero-title { font-size: 1.8rem; }
    .section-title { font-size: 1.6rem; }
}
