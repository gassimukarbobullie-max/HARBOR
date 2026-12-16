# Regenerates every HTML page from one shared header/footer, so navigation stays identical.
# Edit page bodies here, then run: python3 build.py   (page behaviour lives in js/pages/*.js)
NAV=[("index.html","Home"),("find-talent.html","Find Talent"),("find-work.html","Find Work"),("explore-skills.html","Explore Skills"),("about.html","About"),("contact.html","Contact")]
IMG={
 "hero":"https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=70",
 "team":"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=70",
 "login":"https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=70",
 "contact":"https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=900&q=70"}
ANCHOR='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M6 12H3a9 9 0 0 0 18 0h-3M8 12h8"/></svg>'
GH='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>'
FB='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
def head(title,css,page):
    links="".join(f'<li><a href="{h}"{" class=\"active\" aria-current=\"page\"" if h==page else ""}>{t}</a></li>' for h,t in NAV)
    cs="".join(f'<link rel="stylesheet" href="css/pages/{c}.css">' for c in css)
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | HARBOR</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styles.css"><link rel="stylesheet" href="css/components.css"><link rel="stylesheet" href="css/animations.css">{cs}<link rel="stylesheet" href="css/responsive.css"><link rel="stylesheet" href="css/harbor-polish.css">
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="bar">
<a class="logo" href="index.html" aria-label="HARBOR home">{ANCHOR}<span>HARBOR</span></a>
<button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>
<nav id="nav" class="nav" aria-label="Main"><ul>{links}</ul><div class="nav-cta"><a class="btn btn-ghost" href="login.html">Login</a><a class="btn btn-primary" href="login.html#join">Sign up</a></div></nav>
</div></header>
<main id="main" tabindex="-1">'''
FOOT='''</main>
<footer class="site-footer"><div class="foot">
<div class="foot-brand"><a class="logo light" href="index.html">'''+ANCHOR+'''<span>HARBOR</span></a><p>A freelance marketplace for Sierra Leone.</p></div>
<ul class="foot-links">'''+"".join(f'<li><a href="{h}">{t}</a></li>' for h,t in NAV[1:3]+NAV[4:6])+'''</ul>
<div class="social"><a data-social="github" href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener">'''+GH+'''</a><a data-social="facebook" href="https://www.facebook.com" aria-label="Facebook" target="_blank" rel="noopener">'''+FB+'''</a></div>
</div><div class="legal"><span>&copy; 2026 HARBOR</span><span><a href="privacy.html">Privacy Policy</a> &nbsp;&middot;&nbsp; <a href="terms.html">Terms and Conditions</a></span></div></footer>
<script src="js/main.js" type="module"></script>
<script src="js/pages/{js}.js" type="module"></script>
</body></html>'''
def page(fn,title,css,js,body):
    open(fn,"w").write(head(title,css,fn)+body+FOOT.replace("{js}",js))
def phead(h,p,extra=""): return f'<section class="page-head"><div class="wrap"><h1>{h}</h1><p class="lead">{p}</p>{extra}</div></section>'

# HOME ---------------------------------------------------------
page("index.html","Find local talent",["home"],"index",f'''
<section class="hero"><img class="hero-bg" src="{IMG["hero"]}" alt="People collaborating around a laptop outdoors" fetchpriority="high">
<div class="wrap hero-in"><p class="hero-kicker rise r1">A LOCAL MARKETPLACE FOR GREAT WORK</p><h1 class="rise r1">Great work starts<br>with the right people.</h1>
<p class="lead rise r2">HARBOR connects Sierra Leone's freelancers with clients who are ready to hire.</p>
<form class="hero-search rise r3" action="find-talent.html" role="search"><label class="sr" for="q">Search skills or names</label><input id="q" name="q" placeholder="Try &ldquo;Logo Designer&rdquo; or &ldquo;Accountant&rdquo;"><button class="btn btn-primary">Find talent</button></form>
<div class="hero-links rise r4"><a class="btn btn-light" href="find-work.html">Browse work</a><a class="btn btn-outline" href="login.html#join">Create a profile</a></div><p class="hero-note">Discover local expertise. Share your work. Find your next opportunity.</p></div></section>
<section class="band"><div class="wrap"><div class="sec-head"><div><h2>Explore services</h2><p class="muted">Find the right skills for your next project.</p></div><a href="explore-skills.html">All skills</a></div><div class="cat-grid reveal" id="cats"></div></div></section>
<section class="wrap sec"><div class="sec-head"><h2>Featured freelancers</h2><a href="find-talent.html">See all</a></div><div class="grid3 reveal" id="talent"></div></section>
<section class="wrap sec"><div class="sec-head"><h2>New projects on HARBOR</h2><a href="find-work.html">See all</a></div><div class="grid3 reveal" id="work"></div></section>
<section class="wrap how-section sec"><div class="how-intro"><span class="eyebrow">A simpler way to connect</span><h2>From discovery to good work.</h2><p class="muted">Whether you are hiring or looking for your next opportunity, HARBOR helps you take the next step.</p></div><div class="how-grid"><article><span class="how-number">01</span><h3>Discover talent</h3><p>Explore skills and find professionals whose work fits your needs.</p></article><article><span class="how-number">02</span><h3>Share an opportunity</h3><p>Publish a clear project brief or build a profile that shows what you do.</p></article><article><span class="how-number">03</span><h3>Make a connection</h3><p>Review portfolios, reach out and agree on the work together.</p></article></div></section><section class="cta-band"><div class="wrap"><h2>Good work starts with a conversation.</h2><a class="btn btn-primary" href="contact.html">Talk to us</a></div></section>''')

# FIND TALENT -------------------------------------------------
page("find-talent.html","Find talent",["marketplace"],"find-talent",phead("Find talent","Search freelancers by name, title or skill.",'''
<form class="filters" id="filters" role="search" onsubmit="return false"><div class="f-wide"><label class="sr" for="q">Search</label><input id="q" type="search" placeholder="Search name, title or skill"></div>
<div><label class="sr" for="cat">Category</label><select id="cat"><option value="">All categories</option></select></div>
<div><label class="sr" for="avail">Availability</label><select id="avail"><option value="">Any availability</option><option>Available now</option><option>Part-time</option><option>Not available</option></select></div>
<div><label class="sr" for="sort">Sort</label><select id="sort"><option value="new">Newest first</option><option value="name">Name A to Z</option></select></div></form>''')+'''
<section class="wrap sec"><p id="count" class="muted" aria-live="polite"></p><div id="list" class="grid3"></div></section>''')

# FIND WORK --------------------------------------------------
page("find-work.html","Find work",["marketplace"],"find-work",phead("Find work","Open projects from clients.",'''
<form class="filters" id="filters" role="search" onsubmit="return false"><div class="f-wide"><label class="sr" for="q">Search</label><input id="q" type="search" placeholder="Search projects or skills"></div>
<div><label class="sr" for="cat">Category</label><select id="cat"><option value="">All categories</option></select></div>
<div><label class="sr" for="sort">Sort</label><select id="sort"><option value="new">Newest first</option><option value="title">Title A to Z</option></select></div></form>''')+'''
<section class="wrap sec"><p id="count" class="muted" aria-live="polite"></p><div id="list" class="grid3"></div></section>''')

# EXPLORE SKILLS ---------------------------------------------
page("explore-skills.html","Explore skills",["marketplace"],"explore-skills",phead("Explore skills","Browse every profession on HARBOR. Choose a skill to see the freelancers who offer it.",'<form class="filters" onsubmit="return false" role="search"><div class="f-wide"><label class="sr" for="q">Search skills and services</label><input id="q" type="search" placeholder="Search skills, services or categories"></div><div><label class="sr" for="grp">Category</label><select id="grp"><option value="">All categories</option></select></div></form>')+'''
<div class="wrap sec" id="groups"></div>''')

# CATEGORY RESULTS --------------------------------------------
page("category.html","Category",["marketplace"],"category",'''<section class="page-head"><div class="wrap"><p class="crumbs"><a href="explore-skills.html">Explore skills</a> <span aria-hidden="true">/</span> <span id="crumb">Category</span></p><h1 id="ctitle">Category</h1><p class="lead" id="cdesc"></p>
<form class="filters" onsubmit="return false" role="search"><div class="f-wide"><label class="sr" for="q">Search</label><input id="q" type="search" placeholder="Search name, title or skill"></div><div><label class="sr" for="avail">Availability</label><select id="avail"><option value="">Any availability</option><option>Available now</option><option>Part-time</option><option>Not available</option></select></div></form>
<div class="svc-row" id="svcs" aria-label="Skills in this category"></div></div></section>
<section class="wrap sec"><p id="count" class="muted" aria-live="polite"></p><div id="list" class="grid3"></div></section>''')

# PROFILE VIEW ------------------------------------------------
page("freelancer-profile.html","Freelancer profile",["profiles"],"freelancer-profile",'<section class="wrap sec" id="profile"><p class="muted">Loading profile...</p></section>')

# CREATE / EDIT FREELANCER PROFILE ---------------------------
page("create-freelancer-profile.html","Freelancer profile",["profiles"],"create-freelancer-profile",phead("Your freelancer profile","Clients see this page when they find you. Fill in what you want them to know.")+'''
<section class="wrap sec form-page"><form id="pf" class="form card pad" novalidate>
<div class="photo-row"><div id="photoPrev"></div><div><label for="photo">Profile photo</label><input id="photo" type="file" accept="image/*"><p class="hint">Stored in this browser only.</p></div></div>
<div class="two"><div><label for="name">Full name</label><input id="name" required autocomplete="name"></div><div><label for="title">Professional title</label><input id="title" required placeholder="e.g. Brand Designer"></div></div>
<label for="bio">Short biography</label><textarea id="bio" rows="4" maxlength="500" required></textarea>
<div class="two"><div><label for="location">Location</label><input id="location" placeholder="e.g. Freetown"></div><div><label for="availability">Availability</label><select id="availability"><option>Available now</option><option>Part-time</option><option>Not available</option></select></div></div>
<fieldset><legend>Skills (up to 15)</legend><div id="skills"></div></fieldset>
<label for="experience">Experience</label><textarea id="experience" rows="3"></textarea>
<label for="education">Education</label><textarea id="education" rows="2"></textarea>
<label for="qualifications">Qualifications</label><textarea id="qualifications" rows="2"></textarea>
<div class="two"><div><label for="email">Professional email (optional)</label><input id="email" type="email" autocomplete="email"></div><div class="check-col"><label class="radio"><input type="checkbox" id="showEmail"> Show my email on my public profile</label></div></div>
<div class="two"><div><label for="github">GitHub link</label><input id="github" type="url" placeholder="https://"></div><div><label for="linkedin">LinkedIn link</label><input id="linkedin" type="url" placeholder="https://"></div></div>
<label for="website">Website</label><input id="website" type="url" placeholder="https://">
<p class="err" id="err" role="alert"></p><div class="row"><button class="btn btn-primary" type="submit">Save profile</button><a class="btn btn-line" id="viewLink" href="find-talent.html" hidden>View public profile</a></div></form>
<div class="card pad" id="portfolio"><h2>Portfolio</h2><p class="muted" id="pfNote">Save your profile first, then add your work here.</p>
<form id="pi" class="form" novalidate hidden><input type="hidden" id="piId"><div class="two"><div><label for="piTitle">Project title</label><input id="piTitle" required></div><div><label for="piLink">External link (optional)</label><input id="piLink" type="url" placeholder="https://"></div></div>
<label for="piDesc">Description</label><textarea id="piDesc" rows="3"></textarea>
<div class="two"><div><label for="piImage">Image</label><input id="piImage" type="file" accept="image/*"></div><div><label for="piDoc">Document (PDF or text, under 400 KB)</label><input id="piDoc" type="file" accept=".pdf,.txt,.doc,.docx"></div></div>
<p class="err" id="piErr" role="alert"></p><div class="row"><button class="btn btn-primary" type="submit" id="piSave">Add to portfolio</button><button class="btn btn-line" type="button" id="piCancel" hidden>Cancel edit</button></div></form>
<div id="piList" class="gallery"></div></div></section>''')

# CREATE CLIENT PROFILE ---------------------------------------
page("create-client-profile.html","Client profile",["profiles"],"create-client-profile",phead("Your client profile","Tell freelancers who is hiring.")+'''
<section class="wrap sec form-page"><form id="cf" class="form card pad" novalidate>
<label for="org">Name or organisation</label><input id="org" required>
<label for="about">About you or your business</label><textarea id="about" rows="4" maxlength="500"></textarea>
<div class="two"><div><label for="location">Location</label><input id="location"></div><div><label for="website">Website</label><input id="website" type="url" placeholder="https://"></div></div>
<p class="err" id="err" role="alert"></p><button class="btn btn-primary" type="submit">Save client profile</button></form></section>''')

# POST PROJECT + DETAILS --------------------------------------
page("post-project.html","Post a project",["profiles"],"post-project",phead("Post a project","Describe the work. Freelancers can then apply.")+'''
<section class="wrap sec form-page"><form id="jf" class="form card pad" novalidate>
<label for="title">Project title</label><input id="title" required>
<div class="two"><div><label for="category">Category</label><select id="category"></select></div><div><label for="budget">Budget</label><input id="budget" placeholder="e.g. Le 2,000,000"></div></div>
<div class="two"><div><label for="location">Location</label><input id="location" placeholder="Freetown or Remote"></div><div><label for="deadline">Deadline (optional)</label><input id="deadline" type="date"></div></div>
<label for="description">Description</label><textarea id="description" rows="6" required></textarea>
<fieldset><legend>Skills needed (up to 10)</legend><div id="skills"></div></fieldset>
<p class="err" id="err" role="alert"></p><button class="btn btn-primary" type="submit" id="jsave">Publish project</button></form></section>''')
page("project-details.html","Project details",["profiles"],"project-details",'<section class="wrap sec" id="project"><p class="muted">Loading project...</p></section>')

# DASHBOARD ---------------------------------------------------
page("dashboard.html","Dashboard",["dashboard"],"dashboard",'<section class="wrap sec" id="dash"><p class="muted">Loading dashboard...</p></section>')

# ABOUT -------------------------------------------------------
page("about.html","About",["about"],"about",f'''
<section class="wrap about-hero"><div><span class="eyebrow">About HARBOR</span><h1>A place for local talent to do good work.</h1><p class="lead">A harbor is where people arrive, meet and move forward. HARBOR does that for Sierra Leone's freelancers and the people who hire them.</p><div class="row"><a class="btn btn-primary" href="login.html#join">Join HARBOR</a><a class="btn btn-line" href="find-talent.html">Find talent</a></div></div><img src="{IMG["team"]}" alt="Colleagues working together at a table" loading="lazy"></section>
<section class="wrap sec"><div class="grid2 reveal"><div class="card pad"><h3>Our mission</h3><p>Make it simple for Sierra Leoneans to find fair, well-matched work and for businesses to find skilled people nearby.</p></div><div class="card pad"><h3>Our vision</h3><p>A trusted local marketplace where talent is easy to see and good work leads to more work.</p></div></div></section>
<section class="wrap sec"><h2>Core values</h2><div class="grid4 reveal"><div class="card pad"><h3>Trust</h3><p>Clear profiles and clear briefs.</p></div><div class="card pad"><h3>Opportunity</h3><p>Every skill has a place here.</p></div><div class="card pad"><h3>Respect</h3><p>Fair terms for both sides.</p></div><div class="card pad"><h3>Local first</h3><p>Built around Sierra Leone.</p></div></div></section>
<section class="wrap sec"><h2>How HARBOR works</h2><ol class="steps reveal"><li><h3>Create a profile</h3><p>Choose your skills and show your work.</p></li><li><h3>Post or find a project</h3><p>Clients describe the job. Freelancers browse and apply.</p></li><li><h3>Connect and deliver</h3><p>Agree the details and get to work.</p></li></ol></section>
<section class="wrap sec"><div class="grid2 reveal"><div class="card pad"><h3>For clients</h3><ul class="ticks"><li>Search by skill, category and availability</li><li>Review real portfolios before you reach out</li><li>Post a project and manage applicants</li></ul></div><div class="card pad"><h3>For freelancers</h3><ul class="ticks"><li>Build a profile and portfolio that is easy to share</li><li>Apply to projects and track each application</li><li>Switch to client mode when you need to hire</li></ul></div></div></section>
<section class="cta-band"><div class="wrap"><h2>Find your place at HARBOR.</h2><a class="btn btn-primary" href="login.html#join">Create account</a></div></section>''')

# CONTACT -----------------------------------------------------
page("contact.html","Contact",["contact"],"contact",f'''
<section class="page-head dark"><div class="wrap"><span class="eyebrow eyebrow-light">WE WOULD LOVE TO HEAR FROM YOU</span><h1>Contact us</h1><p class="lead">Questions about hiring, working or your account? Send us a message.</p></div></section>
<section class="wrap contact"><aside class="contact-info"><img src="{IMG["contact"]}" alt="HARBOR team member smiling" loading="lazy"><div class="card pad"><h3>Where we are</h3><p>Freetown, Sierra Leone</p></div><div class="card pad" id="emailCard" hidden><h3>Email</h3><p id="emailText"></p></div></aside>
<form id="contactForm" class="form card pad" novalidate><div class="two"><div><label for="n">Name</label><input id="n" autocomplete="name" required></div><div><label for="e">Email</label><input id="e" type="email" autocomplete="email" required></div></div>
<label for="s">Subject</label><input id="s" required><label for="m">Message</label><textarea id="m" rows="6" required></textarea>
<p class="err" id="err" role="alert"></p><button class="btn btn-primary" type="submit">Send message</button>
<div class="note" id="note" role="status" hidden></div></form></section>''')

# LOGIN -------------------------------------------------------
open("login.html","w").write(head("Login",["authentication"],"login.html")+f'''
<section class="auth"><div class="auth-photo" style="background-image:url('{IMG["login"]}')" role="img" aria-label="Freelancers meeting at a table"><div><h2>Welcome aboard.</h2><p>Find work, hire talent and keep every project in one place.</p></div></div>
<div class="auth-panel"><div class="tabs" role="tablist"><button type="button" role="tab" id="tab-in" aria-selected="true" aria-controls="p-in">Login</button><button type="button" role="tab" id="tab-up" aria-selected="false" aria-controls="p-up">Sign up</button></div>
<form id="p-in" class="form" role="tabpanel" aria-labelledby="tab-in" novalidate><h1>Login</h1><label for="le">Email</label><input id="le" type="email" autocomplete="email" required><label for="lp">Password</label><input id="lp" type="password" autocomplete="current-password" required><p class="err" role="alert"></p><button class="btn btn-primary" type="submit">Login</button></form>
<form id="p-up" class="form" role="tabpanel" aria-labelledby="tab-up" hidden novalidate><h1>Create account</h1><label for="rn">Full name</label><input id="rn" autocomplete="name" required><label for="re">Email</label><input id="re" type="email" autocomplete="email" required><label for="rp">Password (8+ characters)</label><input id="rp" type="password" autocomplete="new-password" required>
<fieldset><legend>Account type (choose one or both)</legend><label class="radio"><input type="checkbox" name="role" value="freelancer" checked> Freelancer: find work</label><label class="radio"><input type="checkbox" name="role" value="client"> Client: hire talent</label></fieldset><p class="err" role="alert"></p><button class="btn btn-primary" type="submit">Create account</button></form>
<p class="small muted note-demo">Accounts and activity in this version are stored in this browser only.</p></div></section>'''+FOOT.replace("{js}","login").replace('<footer class="site-footer">','<footer class="site-footer">'))

# LEGAL -------------------------------------------------------
LEG="<p class=\"muted\">This policy text is a starting point and should be reviewed for the final HARBOR service before launch.</p>"
page("privacy.html","Privacy Policy",["about"],"legal",phead("Privacy Policy","How this browser-based version handles your information.")+f'<section class="wrap sec prose">{LEG}<h2>What is stored</h2><p>In this version, accounts, profiles, projects and applications are saved in your own browser (localStorage). Nothing is sent to a HARBOR server.</p><h2>Passwords</h2><p>Passwords are hashed in your browser. This is not a substitute for secure server-side authentication.</p><h2>Contacting freelancers</h2><p>Email links open your own email app. HARBOR does not send or store those messages.</p></section>')
page("terms.html","Terms and Conditions",["about"],"legal",phead("Terms and Conditions","The rules for using HARBOR.")+f'<section class="wrap sec prose">{LEG}<h2>Current release</h2><p>HARBOR is currently a browser-based release. Listings marked Example are illustrative profiles and project content, not verified users or client requests.</p><h2>Your content</h2><p>You are responsible for the profiles, portfolio files and projects you add, and you must only upload work you have the right to share.</p></section>')
