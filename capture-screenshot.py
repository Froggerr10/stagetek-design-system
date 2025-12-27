from playwright.sync_api import sync_playwright
import sys

def capture_screenshot(html_file, output_file, width=1920, height=1080):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={'width': width, 'height': height})
        page.goto(f'file:///{html_file}')
        page.wait_for_timeout(1000)  # Wait for page to render
        page.screenshot(path=output_file, full_page=True)
        browser.close()

if __name__ == '__main__':
    html_file = sys.argv[1]
    output_file = sys.argv[2]
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 1920
    height = int(sys.argv[4]) if len(sys.argv) > 4 else 1080
    capture_screenshot(html_file, output_file, width, height)