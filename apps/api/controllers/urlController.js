const fetch = require("node-fetch");
const cheerio = require("cheerio");
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

exports.checkAccessibility = async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  try {
    const response = await fetch(`https://${url}`);
    const html = await response.text();
    const $ = cheerio.load(html);

    const rulesPath = path.join(__dirname, "../assets/rules.json");
    const rules = JSON.parse(fs.readFileSync(rulesPath, "utf-8"));

    const issues = [];

    rules.forEach((rule) => {
      const elements = $(rule.selector);
      elements.each((i, el) => {
        let issueFound = false;

        if (rule.property && rule.condition) {
          const style = $(el).css(rule.property);
          if (style) {
            const condition = rule.condition;
            if (condition.startsWith(">=")) {
              const value = parseInt(style);
              const threshold = parseInt(condition.replace(">=", ""));
              issueFound = value < threshold;
            } else if (condition.startsWith("!=")) {
              issueFound = style === condition.replace("!=", "");
            }
          }
        } else {
          issueFound = true;
        }

        if (issueFound) {
          issues.push({
            ruleId: rule.id,
            description: rule.description,
            severity: rule.severity,
            element: $.html(el).trim().slice(0, 100) + "...",
          });
        }
      });
    });

    res.json({
      url,
      totalIssues: issues.length,
      issues,
      summary: `Accessibility scan completed. Found ${issues.length} issues.`,
    });
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Failed to fetch or parse the webpage.",
        details: err.message,
      });
  }
};

exports.checkAccessibility2 = async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  try {
    const rulesPath = path.join(__dirname, "../assets/rules.json");
    const rules = JSON.parse(fs.readFileSync(rulesPath, "utf-8"));

    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(`https://${url}`, { waitUntil: "networkidle2" });

    const groupedIssues = await page.evaluate((rules) => {
      const results = {};

      rules.forEach((rule) => {
        const elements = Array.from(document.querySelectorAll(rule.selector));
        const ruleType = rule.check.type;

        if (!results[ruleType]) {
          results[ruleType] = [];
        }

        elements.forEach((el) => {
          let issueFound = false;
          const check = rule.check;

          if (check.type === "attribute") {
            const attr = el.getAttribute(check.attribute);
            if (check.condition === "exists" && !attr) {
              issueFound = true;
            }
          }

          if (check.type === "text") {
            const text = el.textContent.trim();
            if (check.condition === "not-empty" && text.length === 0) {
              issueFound = true;
            }
          }

          if (check.type === "style") {
            const style = window.getComputedStyle(el);
            const value = style.getPropertyValue(check.property);

            if (check.condition.startsWith(">=")) {
              const num = parseInt(value);
              const threshold = parseInt(check.condition.replace(">=", ""));
              if (num < threshold) issueFound = true;
            } else if (check.condition.startsWith("!=")) {
              if (value.trim() === check.condition.replace("!=", "").trim()) {
                issueFound = true;
              }
            }
          }

          if (issueFound) {
            results[ruleType].push({
              ruleId: rule.id,
              description: rule.description,
              severity: rule.severity,
              element: el.outerHTML,
            });
          }
        });
      });

      return results;
    }, rules);

    await browser.close();

    const totalIssues = Object.values(groupedIssues).reduce(
      (acc, group) => acc + group.length,
      0
    );

    res.json({
      url,
      totalIssues,
      groupedIssues,
      summary: `Accessibility scan completed. Found ${totalIssues} issues.`,
    });
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch or parse the webpage.",
      details: err.message,
    });
  }
};
