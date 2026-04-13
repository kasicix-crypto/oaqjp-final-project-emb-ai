# GitHub Setup Instructions (Tasks 1 & 4)

## Step 1: Create a GitHub Repository

1. Go to https://github.com and log in
2. Click **New repository** (+ icon top right)
3. Set:
   - Repository name: `oaqjp-final-project-emb-ai` (match the IBM repo name)
   - Visibility: **Public** ← required!
4. Click **Create repository**

## Step 2: Push the local project to GitHub

Run these commands in the `final_project` folder:

```bash
git remote add origin https://github.com/YOUR_USERNAME/oaqjp-final-project-emb-ai.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Get the URLs for submission

### Task 1 URL (README.md):
```
https://github.com/YOUR_USERNAME/oaqjp-final-project-emb-ai/blob/main/README.md
```

### Task 4 URL (__init__.py):
```
https://github.com/YOUR_USERNAME/oaqjp-final-project-emb-ai/blob/main/EmotionDetection/__init__.py
```

## Step 4: Run in IBM Skills Network Theia Lab

The Watson NLP API only works inside IBM Skills Network.
To get the terminal outputs for Tasks 2, 3, 4, 5:

1. Open IBM Skills Network Theia Lab
2. Upload the final_project folder (or git clone your fork)
3. Run:
   ```bash
   pip install flask requests pylint
   ```
4. Run the terminal tests and capture outputs as required

## Step 5: Get Screenshots (Tasks 6, 7)

1. In Theia Lab, run: `python3 server.py`
2. Open the preview at port 5000
3. Test "I think I am having fun" → screenshot as `6b_deployment_test.png`
4. Test with blank input → screenshot as `7c_error_handling_interface.png`
