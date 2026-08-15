from playwright.sync_api import sync_playwright

def run_cuj(page):
    # Verify index.html loads and styled properly by Tailwind
    page.goto("file:///app/index.html")
    page.wait_for_timeout(500)

    # Check if a Tailwind class is applied (e.g., text-slate-900 on body)
    body = page.locator("body")
    expect_tailwind = body.evaluate("el => window.getComputedStyle(el).color")

    # Check if FontAwesome is loaded (e.g., fas fa-shield-alt)
    icon = page.locator(".fas.fa-shield-alt").first
    expect_fa = icon.evaluate("el => window.getComputedStyle(el).fontFamily")

    page.screenshot(path="/app/verification.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(record_video_dir="/app/videos")
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
