import * as cheerio from 'cheerio';

export async function scanWebsite(url) {
    try {
        // 1. Validate URL
        if (!url.startsWith('http')) {
            url = 'https://' + url;
        }

        const startTime = Date.now();
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'WebX-Health-Check/1.0 (Business diagnostic tool)'
            }
        });

        const loadTime = Date.now() - startTime;
        const html = await response.text();
        const $ = cheerio.load(html);

        // 2. Performance Checks (Heuristic)
        // Real Lighthouse is too slow for 10s MVP. We use signals.
        const scripts = $('script').length;
        const images = $('img').length;
        // Simple logic: Load time < 800ms (server-to-server) is "Fast"
        // Note: This is server fetch time, shorter than browser load time.
        let speedScore = 100;
        if (loadTime > 1500) speedScore -= 20;
        if (scripts > 20) speedScore -= 10;
        if (scripts > 50) speedScore -= 20;
        if (images > 30) speedScore -= 10;

        const performanceResult = {
            score: Math.max(0, speedScore),
            status: speedScore > 80 ? 'Good' : speedScore > 50 ? 'Needs Improvement' : 'Poor',
            details: `Response time: ${loadTime}ms. Found ${scripts} scripts and ${images} images.`
        };

        // 3. Mobile Checks
        const viewport = $('meta[name="viewport"]').attr('content');
        const hasViewport = !!viewport && viewport.includes('width=device-width');
        const mobileResult = {
            score: hasViewport ? 100 : 0,
            status: hasViewport ? 'Good' : 'Critical Issue',
            details: hasViewport ? 'Mobile viewport tag detected.' : 'Missing mobile viewport tag. Site is likely not responsive.'
        };

        // 4. SEO Checks
        const title = $('title').text();
        const metaDesc = $('meta[name="description"]').attr('content');
        const h1 = $('h1').length;

        let seoScore = 100;
        if (!title) seoScore -= 40;
        if (!metaDesc) seoScore -= 30;
        if (h1 === 0) seoScore -= 20;
        if (title && title.length < 10) seoScore -= 10;

        const seoResult = {
            score: Math.max(0, seoScore),
            status: seoScore > 80 ? 'Good' : seoScore > 50 ? 'Needs Improvement' : 'Poor',
            details: `${title ? 'Title detected.' : 'Missing Title.'} ${metaDesc ? 'Meta description present.' : 'Missing meta description.'} ${h1 > 0 ? 'H1 tag found.' : 'Missing H1 heading.'}`
        };

        // 5. UX/UI Signals
        const buttons = $('button, a[class*="btn"], a[class*="button"]').length;
        const nav = $('nav, header').length;
        const footer = $('footer').length;

        let uxScore = 100;
        if (buttons < 1) uxScore -= 30; // No clear calls to action
        if (nav === 0) uxScore -= 20;
        if (footer === 0) uxScore -= 10;

        const uxResult = {
            score: Math.max(0, uxScore),
            status: uxScore > 80 ? 'Good' : 'Needs Attention',
            details: `${buttons} call-to-action elements detected. ${nav ? 'Navigation found.' : 'No standard navigation structue found.'}`
        };

        // Overall Score Calculation
        const overallScore = Math.round((performanceResult.score + mobileResult.score + seoResult.score + uxResult.score) / 4);

        return {
            url,
            success: true,
            overallScore,
            categories: {
                performance: performanceResult,
                mobile: mobileResult,
                seo: seoResult,
                ux: uxResult
            }
        };

    } catch (error) {
        console.error("Scan error:", error);
        return {
            url,
            success: false,
            error: error.message
        };
    }
}
