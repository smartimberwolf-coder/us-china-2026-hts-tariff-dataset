# 2026–2027 US-China HTS Tariff Stacking Dataset (60 E-Commerce SKUs · MIT)

> Structured CSV & JSON dataset + zero-dependency Node.js CLI covering **2026–2027 active US import tariffs** (USITC HTS Rev 24, `9903.05.31`, `9903.05.86`, `9903.05.90`, Section 232 `9903.82.09`, and Jan 5, 2027 CBP Foreign IOR rules) on 60 top Amazon FBA, TikTok Shop US, and Shopify products sourced from China (1688.com).

**Interactive Web Table & Calculators:** https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table  
**Maintained by:** Kevin Zhang ([SinoScout™ by Nexus China Biz](https://www.nexuschinabiz.com/) · [LinkedIn](https://www.linkedin.com/in/kevin-zhang-nexuschinabiz/) · [Substack](https://nexuschinabiz.substack.com) · Contact: `kevin@nexuschinabiz.com`)  
**Last Checked:** `2026-12-30`

## Official Sources & Last Checked
All tariff headings, Chapter 99 rules, and compliance references in this repository were last reviewed on **December 30, 2026 (`2026-12-30`)** against the following primary U.S. government sources:

- **USITC Harmonized Tariff Schedule of the United States (HTSUS):** https://hts.usitc.gov/ (Column 1 General MFN rates, Chapter 99 Subchapter III, and U.S. Note 52)
- **U.S. Customs and Border Protection (CBP) — Cargo Systems Messaging Service (CSMS):** https://www.cbp.gov/trade/automated/cargo-systems-messaging-service (operational guidance including `CSMS #69326983` for `9903.05.31`, and `CSMS #70652318` / `CSMS #70738275` for the January 5, 2027 Foreign Importer of Record rule)
- **CBP Rulings Online Search System (CROSS):** https://rulings.cbp.gov/ (used to sanity-check product-specific heading boundaries including `N325431` for `4201.00.30`, `N339255` for `4202.92.31`, and electric vs. manual kitchen appliances)
- **USTR Section 301 Investigations (China Lists 1–4A & Forced Labor Action):** https://ustr.gov/issue-areas/enforcement/section-301-investigations (`9903.88.01–.03`, `9903.88.15`, and July 24, 2026 heading `9903.05.31`)
- **Bureau of Industry and Security (BIS) — Section 232 Steel & Aluminum Investigations:** https://www.bis.gov/section-232-investigations (covered steel, aluminum, and copper derivatives under Annex I-B / `9903.82.09`)
- **Federal Register (CBP Foreign IOR Interim Final Rule, `91 FR 70005` / `19 CFR Part 110`):** https://www.federalregister.gov/

## Classification & Rate Verification Methodology
Each of the 60 consumer e-commerce SKUs in [`data/us-china-hts-2026.csv`](./data/us-china-hts-2026.csv) and [`data/us-china-hts-2026.json`](./data/us-china-hts-2026.json) was checked using a repeatable 5-step process (last verified **2026-12-30**):

1. **Primary 8/10-digit HTSUS classification & Column 1 MFN lookup:** Each representative product specification (material, power source, and primary function) was matched to its 8- or 10-digit HTSUS line in the published USITC HTS schedule (`hts.usitc.gov`, Rev 24) and cross-checked against public CBP CROSS rulings where product boundaries commonly diverge (for example, electric domestic grinders under `8509.40.00` vs. hand-operated mechanical grinders under `8210.00.00`, and stainless tumblers under `7323.93.00` vs. vacuum flasks under `9617.00.10`).
2. **Legacy 2018 Section 301 China List check:** Each 8- and 10-digit subheading was programmatically audited against the official USITC `China Tariffs` table (2026 HTS Rev 24) and Chapter 99 U.S. Note 20 for Lists 1–3 (`9903.88.01–.04`, `+25.0%`), List 4A (`9903.88.15`, `+7.5%`), and suspended List 4B / unlisted lines (`9903.88.16`, `0.0%`).
3. **Chapter 99 `9903.05.31` (+12.5%) & U.S. Note 52 exemption check:** Applied the July 24, 2026 `+12.5%` surcharge per U.S. Note 52 / CBP `CSMS #69326983`, then checked line-by-line eligibility for `9903.05.86` (Note 52(b) listed tech/network lines such as `8517.62.00`, `8517.13.00`, `8471.30.01`, `8523.51.00`) and `9903.05.90` (Note 52(f) covered Section 232 articles).
4. **Section 232 Annex I-B (`9903.82.09`, +25.0%) non-stacking check:** Checked steel and aluminum derivative SKUs (`7323.93.00`, `7323.99.90.80`, `8302.30.30`, `8302.50.00.00` under Note 16(c)(vi)–(vii) / `9903.82.09` +25%, and `9403.20.00` under Note 16(c)(ix)–(x) & 16(f) / `9903.82.10` 15% floor) so covered Section 232 entries are paired with `9903.05.90` (0% `9903.05.31`) rather than double-stacked.
5. **Additive rate calculation & scope limits:** Total rate equals `MFN + Sec 301 + 9903.05.31 (if applicable) + Sec 232 (if applicable)`, excluding formal entry fees (`0.3464%` MPF and `0.125%` Ocean HMF) unless `--mpf` is passed in the CLI. Benchmark EXW RMB/USD figures are illustrative planning midpoints sampled from Chinese 1688.com industrial-belt listings at `1 USD = 6.71 CNY`. **Not legal, tax, or customs advice:** actual duty liability depends on exact BOM composition, melt-and-pour origin, AD/CVD orders, and binding CBP rulings; confirm final entry coding with a licensed U.S. customs broker before filing CBP Form 7501.

## Why This Dataset Exists
Most public spreadsheets stopped updating before **July 24, 2026** or incorrectly double-stack Section 232 metals with heading `9903.05.31`. This dataset models the additive stack under **USITC HTS Rev 24** and **CBP CSMS #69326983**:

- **Standard post-July-24-2026 China stack:** `MFN + 2018 Sec 301 List (0% / 7.5% / 25%) + 12.5% (9903.05.31 Forced Labor)`
- **Exemption `9903.05.86` (U.S. Note 52(b)):** Exempts covered network/tech lines (e.g., `8517.62.00.90` smart rings = **7.5%**, `8523.51.00` flash cards = **7.5%**, `8471.30.01` PCs = **0%**, `8517.13.00` smartphones = **0%**) from `+12.5%`.
- **Exemption `9903.05.90` (U.S. Note 52(f)):** Exempts listed **Section 232 Annex I-B** metal derivatives (`9903.82.09`, +25% full customs value) from double-stacking `+12.5%` `9903.05.31`. Example: `7323.93.00` stainless tumblers = **27.0%**, NOT 39.5%.
- **De Minimis Section 321:** Suspended globally August 29, 2025.
- **2027 Compliance Rule:** January 5, 2027 CBP Foreign Importer of Record & CTPAT rule (`19 CFR Part 110` / `CSMS #70652318` & `CSMS #70738275`, ACE transition warnings through May 5, 2027).

## Quickstart CLI (Zero Dependencies)
```bash
node bin/hts-calc.mjs 8517.62 --exw 85
node bin/hts-calc.mjs 8509.40 --exw 35 --qty 500 --ship 2.2 --mpf
node bin/hts-calc.mjs --search coffee
node bin/hts-calc.mjs --list
```

## Deep-Dive Technical Guides (`docs/`)
- [Section 232 (`9903.82.09`) vs. `9903.05.90` in 2027: Stop Overpaying 12.5% on Metal Imports](./docs/section-232-9903-82-09-vs-9903-05-90-guide.md) — [Live Savings Calculator](https://www.nexuschinabiz.com/section-232-9903-82-09-vs-9903-05-90-exemption)
- [Jan 5, 2027 CBP Foreign Importer of Record & CTPAT Rule Guide (`19 CFR 110` / `CSMS #70652318`)](./docs/cbp-foreign-ior-ctpat-jan-5-2027-guide.md) — [Live Checker](https://www.nexuschinabiz.com/cbp-foreign-ior-ctpat-2027-checker)
- [Electric vs. Manual Coffee Grinders in 2027: The 24.5% US Tariff Gap (`8509.40` vs `8210.00`)](./docs/coffee-grinder-hts-8509-vs-8210-tariff-arbitrage.md) — [Live Calculator](https://www.nexuschinabiz.com/1688-coffee-grinder-hts-8509-vs-8210-tariff-arbitrage)
- [The 3 Biggest US-China Tariff Calculation Mistakes After July 24, 2026 (`9903.05.31`, `9903.05.86` & Sec 232)](./docs/us-china-tariff-mistakes-9903-05-31-and-section-232.md) — [Live Calculator](https://www.nexuschinabiz.com/hts-9903-05-31-china-tariff-calculator)
- [Dog Collar HS Code (`4201.00.30`) in 2027: Exact 39.9% US Tariff (List 3) & 1688 Pingyang Sourcing Guide](./docs/dog-collar-hts-4201-00-30-tariff-and-1688-sourcing.md) — [Live Calculator](https://www.nexuschinabiz.com/1688-pet-products-dog-collar-hts-4201-tariff-calculator)

## Full 60-SKU Reference Table (Updated 2026-12-30 · Verified for 2027 · FX 6.71)

| ID | Product | HTS Code | MFN | Sec 301 | 9903.05.31 | Sec 232 | Total | Live Tool |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SKU-01 | Smart Ring & BLE Fitness Wearable | `8517.62.00.90` | 0.0% | 7.5% | 0% (.86) | — | **7.5%** | [Calc](https://www.nexuschinabiz.com/1688-smart-watch-fitness-tracker-hts-8517-tariff-guide) |
| SKU-02 | Polarized TR90 Sunglasses & Blue Light Glasses | `9004.10.00` | 2.0% | 7.5% | +12.5% | — | **22.0%** | [Calc](https://www.nexuschinabiz.com/1688-sunglasses-blue-light-glasses-hts-9004-calculator) |
| SKU-03 | Tactical Dog Collar & No-Pull Pet Harness | `4201.00.30` | 2.4% | 25.0% | +12.5% | — | **39.9%** | [Calc](https://www.nexuschinabiz.com/1688-pet-products-dog-collar-hts-4201-tariff-calculator) |
| SKU-04 | Travel Backpack, Cosmetic Bag & Packing Cubes | `4202.92.31` | 17.6% | 25.0% | +12.5% | — | **55.1%** | [Calc](https://www.nexuschinabiz.com/1688-travel-backpack-cosmetic-bag-hts-4202-tariff-guide) |
| SKU-05 | 40oz Insulated Stainless Steel Tumbler | `7323.93.00` | 2.0% | 0.0% | 0% (.90) | +25.0% | **27.0%** | [Calc](https://www.nexuschinabiz.com/1688-stainless-steel-tumbler-hts-7323-sourcing) |
| SKU-06 | Seamless Gym Sets & Yoga Leggings | `6104.63.20` | 28.2% | 7.5% | +12.5% | — | **48.2%** | [Calc](https://www.nexuschinabiz.com/1688-yoga-activewear-leggings-hts-6104-sourcing-guide) |
| SKU-07 | Platinum Silicone Kitchenware & Drying Mats | `3924.10.40` | 3.4% | 0.0% | +12.5% | — | **15.9%** | [Calc](https://www.nexuschinabiz.com/1688-silicone-kitchenware-hts-3924-tariff-guide) |
| SKU-08 | Baby Silicone Suction Feeding Set (CPC) | `3924.10.40` | 3.4% | 0.0% | +12.5% | — | **15.9%** | [Calc](https://www.nexuschinabiz.com/1688-baby-silicone-feeding-set-hts-3924-sourcing) |
| SKU-09 | Portable USB-C Electric Espresso Maker | `8516.71.00` | 3.7% | 7.5% | +12.5% | — | **23.7%** | [Calc](https://www.nexuschinabiz.com/1688-portable-espresso-coffee-maker-hts-8516-sourcing) |
| SKU-10 | Ceramic Coffee Mug & Matcha Bowl Set | `6912.00.44` | 10.0% | 0.0% | +12.5% | — | **22.5%** | [Calc](https://www.nexuschinabiz.com/1688-ceramic-coffee-mug-tableware-hts-6912-tariff-guide) |
| SKU-11 | MagSafe 3-in-1 Charger & Qi2 Wireless Stand | `8504.40.85` | 0.0% | 25.0% | +12.5% | — | **37.5%** | [Calc](https://www.nexuschinabiz.com/1688-magsafe-phone-case-charger-hts-8504-sourcing) |
| SKU-12 | Pet Grooming Vacuum & Electric Scrubber | `8509.80.50` | 4.2% | 0.0% | +12.5% | — | **16.7%** | [Calc](https://www.nexuschinabiz.com/1688-pet-grooming-vacuum-appliance-hts-8509-calculator) |
| SKU-13 | Acrylic Desk & Magnetic Makeup Organizer | `3926.10.00` | 5.3% | 0.0% | +12.5% | — | **17.8%** | [Calc](https://www.nexuschinabiz.com/1688-acrylic-desk-organizer-hts-3926-sourcing) |
| SKU-14 | Moso Bamboo Drawer Organizer & Wrap Dispenser | `4420.90.80` | 3.2% | 25.0% | +12.5% | — | **40.7%** | [Calc](https://www.nexuschinabiz.com/1688-bamboo-home-storage-organizer-hts-4420-sourcing) |
| SKU-15 | LED Neon Sign & Motion Sensor Closet Light | `9405.42.84` | 3.9% | 25.0% | +12.5% | — | **41.4%** | [Calc](https://www.nexuschinabiz.com/1688-led-neon-sign-lighting-hts-9405-tariff-guide) |
| SKU-16 | Open-Ear Bluetooth Audio & OWS Earbuds | `8518.30.20` | 0.0% | 0.0% | +12.5% | — | **12.5%** | [Calc](https://www.nexuschinabiz.com/1688-bluetooth-earbuds-audio-hts-8518-tariff-calculator) |
| SKU-17 | Wooden Montessori Toys & Busy Boards | `9503.00.00` | 0.0% | 0.0% | +12.5% | — | **12.5%** | [Calc](https://www.nexuschinabiz.com/1688-wooden-montessori-toys-hts-9503-tariff-calculator) |
| SKU-18 | Weighted Plushies & Custom Stuffed Animals | `9503.00.00` | 0.0% | 0.0% | +12.5% | — | **12.5%** | [Calc](https://www.nexuschinabiz.com/1688-plush-toys-stuffed-animals-hts-9503-sourcing) |
| SKU-19 | 1200GSM Microfiber Car Drying Towels | `6307.10.20` | 5.3% | 7.5% | +12.5% | — | **25.3%** | [Calc](https://www.nexuschinabiz.com/1688-microfiber-cleaning-cloth-towel-hts-6307-calculator) |
| SKU-20 | Rose Quartz Gua Sha & Stainless Cryo Globes | `7116.20.40` | 10.5% | 7.5% | +12.5% | — | **30.5%** | [Calc](https://www.nexuschinabiz.com/1688-beauty-jade-roller-gua-sha-hts-7116-tariff-guide) |
| SKU-21 | DIY Cluster Lashes & Cosmetic Brush Sets | `9603.30.60` | 0.0% | 0.0% | +12.5% | — | **12.5%** | [Calc](https://www.nexuschinabiz.com/1688-false-eyelashes-cosmetic-brushes-hts-9603-sourcing) |
| SKU-22 | Pop-Up Automatic Camping Tent | `6306.22.90` | 8.8% | 7.5% | +12.5% | — | **28.8%** | [Calc](https://www.nexuschinabiz.com/1688-camping-tent-outdoor-gear-hts-6306-tariff-calculator) |
| SKU-23 | T700 Raw Carbon Pickleball Paddle | `9506.59.80` | 4.0% | 7.5% | +12.5% | — | **24.0%** | [Calc](https://www.nexuschinabiz.com/1688-pickleball-paddle-sports-hts-9506-sourcing-guide) |
| SKU-24 | 4K Car Dashcam & Wireless CarPlay Screen | `8525.89.40` | 0.0% | 7.5% | +12.5% | — | **20.0%** | [Calc](https://www.nexuschinabiz.com/1688-car-dashcam-auto-accessories-hts-8525-calculator) |
| SKU-25 | PVD 18K Gold Waterproof 316L Jewelry | `7117.19.90` | 11.0% | 7.5% | +12.5% | — | **31.0%** | [Calc](https://www.nexuschinabiz.com/1688-jewelry-stainless-steel-ring-hts-7117-sourcing) |
| SKU-26 | Custom Magnetic Folding Gift Boxes | `4819.20.00` | 0.0% | 25.0% | +12.5% | — | **37.5%** | [Calc](https://www.nexuschinabiz.com/1688-custom-packaging-gift-boxes-hts-4819-calculator) |
| SKU-27 | SK5 Pruning Shears & Garden Hand Tools | `8201.50.00` | 2.8%+1¢ | 25.0% | +12.5% | — | **40.3%** | [Calc](https://www.nexuschinabiz.com/1688-gardening-tools-planter-pots-hts-8201-sourcing-guide) |
| SKU-28 | Electric Burr Coffee Grinder (USB-C Ceramic) | `8509.40.00` | 4.2% | 0.0% | +12.5% | — | **16.7%** | [Calc](https://www.nexuschinabiz.com/1688-coffee-grinder-hts-8509-vs-8210-tariff-arbitrage) |
| SKU-29 | Manual Hand Coffee Grinder (Steel/Alum) | `8210.00.00` | 3.7% | 25.0% | +12.5% | — | **41.2%** | [Calc](https://www.nexuschinabiz.com/1688-coffee-grinder-hts-8509-vs-8210-tariff-arbitrage) |
| SKU-30 | CNC Anodized Aluminum Laptop Stand | `8302.50.00.00` | 0.0% | 25.0% | 0% (.90) | +25.0% | **50.0%** | [Calc](https://www.nexuschinabiz.com/section-232-9903-82-09-vs-9903-05-90-exemption) |
| SKU-31 | 304 Stainless Stovetop Gooseneck Kettle | `7323.93.00.15` | 2.0% | 0.0% | 0% (.90) | +25.0% | **27.0%** | [Calc](https://www.nexuschinabiz.com/section-232-9903-82-09-vs-9903-05-90-exemption) |
| SKU-32 | 470ml Borosilicate Glass Oil Sprayer (2-Pk) | `7013.49.20.90` | 22.5% | 7.5% | +12.5% | — | **42.5%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-33 | Magnetic Fridge Spice Rack (4-Piece Steel) | `7323.99.90.80` | 3.4% | 25.0% | 0% (.90) | +25.0% | **53.4%** | [Calc](https://www.nexuschinabiz.com/section-232-9903-82-09-vs-9903-05-90-exemption) |
| SKU-34 | 3D Memory Foam Sleep Eye Mask (2-Pk) | `6307.90.98.91` | 7.0% | 7.5% | +12.5% | — | **27.0%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-35 | Dehua Ceramic Matcha Bowl Set (4-Pc) | `6912.00.48.10` | 9.8% | 0.0% | +12.5% | — | **22.3%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-36 | Fabric Booty Resistance Bands (3-Pk) | `9506.91.00.30` | 4.6% | 7.5% | +12.5% | — | **24.6%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-37 | Wireless Smartphone (Unlocked Android/iOS) | `8517.13.00` | 0.0% | 0.0% | 0% (.86) | — | **0.0%** | [Calc](https://www.nexuschinabiz.com/hts-9903-05-31-china-tariff-calculator) |
| SKU-38 | Laptop / Mini PC Computer | `8471.30.01` | 0.0% | 0.0% | 0% (.86) | — | **0.0%** | [Calc](https://www.nexuschinabiz.com/hts-9903-05-31-china-tariff-calculator) |
| SKU-39 | MicroSD / USB Flash Memory Card | `8523.51.00` | 0.0% | 7.5% | 0% (.86) | — | **7.5%** | [Calc](https://www.nexuschinabiz.com/hts-9903-05-31-china-tariff-calculator) |
| SKU-40 | Instant-Read Digital Meat Thermometer | `9025.19.80` | 0.0% | 25.0% | +12.5% | — | **37.5%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-41 | MagSafe Magnetic Car Vent Phone Mount | `8302.30.30` | 2.0% | 25.0% | 0% (.90) | +25.0% | **52.0%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-42 | USB-C Rechargeable Dual Hand Warmer | `8516.79.00` | 2.7% | 0.0% | +12.5% | — | **15.2%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-43 | LED Hollywood Vanity Makeup Mirror | `7009.92.10` | 7.8% | 25.0% | +12.5% | — | **45.3%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-44 | Self-Cleaning Pet Slicker Grooming Brush | `9603.90.80` | 2.8% | 7.5% | +12.5% | — | **22.8%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-45 | Silicone Dish Drying Roll-Up Rack | `3924.10.40` | 3.4% | 0.0% | +12.5% | — | **15.9%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-46 | Electric Spin Scrubber (Cordless Bath) | `8509.80.50` | 4.2% | 0.0% | +12.5% | — | **16.7%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-47 | Passive MagSafe TPU/PC Phone Case | `3926.90.99` | 5.3% | 7.5% | +12.5% | — | **25.3%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-48 | Vacuum Insulated Stainless Flask (≤1L) | `9617.00.10` | 7.2% | 0.0% | +12.5% | — | **19.7%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-49 | Clear Blue Light Blocking Glasses | `9004.90.00` | 2.5% | 7.5% | +12.5% | — | **22.5%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-50 | High-Support Seamless Sports Bra | `6212.10.90` | 16.9% | 7.5% | +12.5% | — | **36.9%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-51 | Cotton-Rich (>50%) Lounge Leggings | `6104.62.20` | 14.9% | 7.5% | +12.5% | — | **34.9%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-52 | Vacuum Storage Compression Bags (6-Pk) | `3923.29.00` | 3.0% | 25.0% | +12.5% | — | **40.5%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-53 | Portable Single Bluetooth Speaker | `8518.21.00` | 0.0% | 7.5% | +12.5% | — | **20.0%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-54 | Standalone Upright Vacuum Cleaner (≤1500W) | `8508.11.00` | 0.0% | 25.0% | +12.5% | — | **37.5%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-55 | Molded PU/PVC Toiletry Bag | `4202.92.45` | 20.0% | 25.0% | +12.5% | — | **57.5%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-56 | Aluminum Illuminated Commercial Sign | `9405.61.60` | 5.3% | 25.0% | +12.5% | — | **42.8%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-57 | Stainless Steel Cutting Board (304) | `7323.93.00` | 2.0% | 0.0% | 0% (.90) | +25.0% | **27.0%** | [Calc](https://www.nexuschinabiz.com/section-232-9903-82-09-vs-9903-05-90-exemption) |
| SKU-58 | Aluminum Folding Ultralight Camp Table | `9403.20.00` | 0.0% | 25.0% | 0% (.90) | +15.0% | **40.0%** | [Calc](https://www.nexuschinabiz.com/section-232-9903-82-09-vs-9903-05-90-exemption) |
| SKU-59 | Silicone Heat-Proof Air Fryer Basket (2-Pk) | `3924.10.40` | 3.4% | 0.0% | +12.5% | — | **15.9%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |
| SKU-60 | Cotton Canvas Tote Bag (12oz Unbleached) | `4202.92.15` | 6.3% | 25.0% | +12.5% | — | **43.8%** | [Calc](https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table) |

## Raw Files
- [`data/us-china-hts-2026.csv`](./data/us-china-hts-2026.csv)
- [`data/us-china-hts-2026.json`](./data/us-china-hts-2026.json)
- Web API mirror: https://www.nexuschinabiz.com/data/us-china-hts-2026.json

## Embeddable Calculator Widget
```html
<iframe src="https://www.nexuschinabiz.com/embed/tariff-widget" width="100%" height="520" style="border:1px solid #1e293b;border-radius:12px;" loading="lazy" title="SinoScout 2026 US-China Tariff Calculator"></iframe>
```

## Related Guides
- [HTS 9903.05.31 Calculator & Note 52 Exemptions](https://www.nexuschinabiz.com/hts-9903-05-31-china-tariff-calculator)
- [Section 232 (9903.82.09) vs 9903.05.90 Guide](https://www.nexuschinabiz.com/section-232-9903-82-09-vs-9903-05-90-exemption)
- [Coffee Grinder 24.5% Tariff Arbitrage (8509.40 vs 8210.00)](https://www.nexuschinabiz.com/1688-coffee-grinder-hts-8509-vs-8210-tariff-arbitrage)
- [1688 True Factory Authenticity Verifier](https://www.nexuschinabiz.com/1688-factory-verification-guide)

## Disclaimer & License
MIT License. Reference planning dataset only — confirm binding classification with a licensed US customs broker before filing CBP Form 7501.
