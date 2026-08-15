from playwright.sync_api import sync_playwright

def run_cuj(page):
    page.goto("http://localhost:8000/index.html")
    page.wait_for_timeout(500)
    page.screenshot(path="/app/verification_http.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(record_video_dir="/app/videos_http")
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
