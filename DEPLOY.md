# Put JobTracker online for free

Start with the extracted project. You need a GitHub account, a Neon Free project, a Render account and a Vercel Hobby account. Keep all compute plans on Free or Hobby. The steps below create one API, one database and one frontend for a personal demo.

**Keep database details private.** The original source included a password. If it was real, change it anywhere it was used. Use a new password for this database. Never paste a password or a full database connection string into GitHub, Vercel or a chat.

## 1. Upload the prepared project to GitHub

1. Extract the ZIP on your computer. Open the folder that contains `render.yaml`.
2. Create a [new GitHub repository](https://github.com/new) in your personal account. Choose **Private**, name it `jobtracker-deploy` and leave the repository empty. Only upload code you have permission to use.
3. Choose **uploading an existing file**. Drag the contents of the extracted folder into the upload area, including the `backend` and `frontend` folders. Commit to `main`.
4. Check that **backend**, **frontend** and **render.yaml** appear together on the first repository page. If you see only a ZIP or an extra parent folder, fix that before connecting Render.

If you already maintain the source, you can apply the changed files on a separate branch in your own repository. Review any local changes first and select that same branch on both hosts.

## 2. Create your PostgreSQL database on Neon

1. Open the [Neon console](https://console.neon.tech/) and create a **Free** project named `jobtracker`. Choose **AWS Asia Pacific (Singapore)** if available to keep it close to the Render API.
2. Click **Connect** and select the direct connection with connection pooling off. The backend already manages connections. Keep the default database and role.
3. Leave this panel open for step 3. The backend automatically creates the tables in the database you select.

| Render variable | Copy this from Neon | Example or description |
| --- | --- | --- |
| `DB_HOST` | Host | Only the hostname, such as `ep-example.ap-southeast-1.aws.neon.tech`. Exclude the port and path. |
| `DB_NAME` | Database | Often `neondb`. This may differ from the project name. |
| `DB_USERNAME` | Role or user | Often `neondb_owner` |
| `DB_PASSWORD` | Password | Copy the original password from the password field. |

If Neon shows a single connection string, the order is `postgresql://USER:PASSWORD@HOST/DATABASE?options`. Select the separate fields view if available. The Docker image sets the JDBC connection format, port 5432 and certificate checks.

## 3. Deploy the backend to Render

1. Open the [Render dashboard](https://dashboard.render.com/). Click **New → Blueprint**, connect GitHub and choose the repository from step 1.
2. Choose the branch containing the files, usually `main`. Give the Blueprint a name such as `jobtracker` and keep `render.yaml` as the path.
3. Enter the four values from Neon. Review the resources. You should see just one Docker web service on **Free** in Singapore. If the review shows a charge, stop and check the selected plan.
4. Click **Deploy Blueprint**. Once the service is live, open the web service and copy its actual public HTTPS address. Render chooses the final hostname.
5. Add `/api/health` to that URL in a browser. A running API returns `{"status":"UP"}`. The bare API URL may return 401, which is expected.

## 4. Deploy the frontend to Vercel

Open [Vercel New Project](https://vercel.com/new), choose your personal **Hobby** account and import the same GitHub repository. Enter these settings before you click **Deploy**.

| Setting | Value |
| --- | --- |
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment variable | `VITE_BACKEND_URL` |
| Value | The Render HTTPS address from step 3, for example `https://your-api.onrender.com`. Leave off `/api` and `/api/health`. |

Copy the stable **production domain** for the new project. The sign-in form will work after step 5. Variables starting with `VITE_` are visible to visitors. The four database variables belong only in Render.

## 5. Allow the Vercel site to use the API

In Render, open **jobtracker-api → Environment**. Add `FRONTEND_URL` and paste your exact Vercel production address, such as `https://your-project.vercel.app`. Include `https://` and leave off page paths such as `/login`. Save and deploy. Wait for **Live** again.

Open the Vercel URL, create a test account, add a sample job and refresh the page. Change the status, sign out and sign in again. Confirm that your job and its new status are still there. Share the Vercel URL when the test passes.

## If something fails

| What happens | What to check |
| --- | --- |
| First request takes about a minute | Render Free sleeps after 15 idle minutes. Open the health URL, wait for UP and retry. |
| Render cannot find a Dockerfile | The file belongs at `backend/Dockerfile` with a capital D. Check the repo layout in step 1. |
| Render reports a database connection error | Check all four Neon fields. Use the hostname alone in `DB_HOST`. Check the database name separately from the project name. |
| API works, but sign-in or registration fails | Compare the browser address with `FRONTEND_URL` in Render. Use the production domain. Deployment preview links have a different origin. |
| The browser requests localhost or a URL with /api/api | Fix `VITE_BACKEND_URL` on Vercel. Redeploy the frontend after changing any Vite variable. |
| Refreshing /login or /register gives 404 | Check that `frontend/vercel.json` was uploaded and the Vercel root is `frontend`. |
| A session ended | Sign in again after 30 idle minutes or when opening a new tab. |

Stay within the free allowances. Render can bill for some overages when a payment method is attached. Check the [Render free limits](https://render.com/docs/free), [Neon pricing](https://neon.com/pricing) and [Vercel Hobby limits](https://vercel.com/docs/plans/hobby) before sharing widely.
