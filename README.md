# RemoteGharTech deployment

The website is static and can be deployed with Firebase Hosting. Contact forms send submissions directly from the visitor's browser to EmailJS; this project does not use a server-side contact Worker.

## EmailJS configuration

The EmailJS service ID and template ID are in `app.js`. The Public Key belongs in the local `emailjs-config.js` file, which is excluded by `.gitignore`. Replace its placeholder with the key shown in **EmailJS Dashboard → Account → General → Public Key**. Do not paste the key into `app.js`, logs, or commits. The service and template IDs are not changed by setting this key.

The contact form sends these template parameters:

| Parameter | Form value |
|---|---|
| `name` | Visitor's name |
| `email` | Visitor's email address |
| `title` | The subject or selected service; defaults to `Website enquiry` |
| `message` | Project details |
| `time` | Submission time in ISO 8601 format |

The frontend sends exactly these five parameters. Configure the EmailJS template to use them, set the recipient address in the template, and set its Reply-To value to `{{email}}`.

In the EmailJS dashboard, restrict allowed origins to the website's production domain(s) and configure the account's available anti-spam protections. The EmailJS public key is visible to visitors by design; do not put a private key or other secret in `app.js`.

### Test locally

Do not open an HTML file directly from File Explorer (`file://`); EmailJS cannot authorize that origin. Instead, run `py -m http.server 8000` from this folder and open `http://localhost:8000`. Add `localhost` to the allowed origins in EmailJS while testing locally, or test on the deployed website. Remove the local origin from EmailJS when it is no longer needed.

## Deploy the website

1. Install or use the Firebase CLI and authenticate with `firebase login`.
2. From this folder, run `firebase deploy --only hosting`.

The included `.firebaserc` selects the existing Firebase project.
