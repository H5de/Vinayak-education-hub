VINAYAK EDUCATIONAL HUB — UPLOAD PACKAGE

Includes homepage, login, result checker, logo and student/staff dashboards.

UPLOAD
1. Extract this ZIP on your phone/computer.
2. Upload ALL files to the ROOT of your GitHub repository (same folder).
3. Commit changes and wait for Cloudflare Pages deployment.
4. Open login.html, choose Student or Staff, enter any non-empty email/password in DEMO mode; it redirects to the matching dashboard.

IMPORTANT SECURITY LIMITATION
This is a static HTML demo. Login is NOT real authentication. It accepts any non-empty email/password, stores the demo session in browser localStorage, and redirects by role. Student data, notices, attendance, marks, and materials are saved only in that same browser and are not shared across devices or users. A visitor could access staff pages or edit browser data. Do NOT use real student data or real passwords.

To make it genuinely live and secure, connect a backend such as Supabase/Firebase with server-side role permissions, authentication, database rules, and password reset email. Static hosting alone cannot securely implement all of that.

The result checker retains only confirmed summary records in the source package; no student marks have been invented.
