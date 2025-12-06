import "./CompanyInfo.css";
import SegmentRevenueChart from "./SegmentRevenueChart";
import StockChart from "./StockChart";
export default function NSESection() {
  return (
    <div className="nse-container">

      {/* ================== FUNDAMENTALS ================== */}
      <div className="fundamentals-card">
        <h2 className="section-title">NSE Company Fundamentals</h2>

        <div className="fundamentals-grid">

          <div className="item">
            <p className="label">Company Name</p>
            <p className="value">National Stock Exchange of India Limited</p>
          </div>

          <div className="item">
            <p className="label">Scrip Name</p>
            <p className="value">NSE India</p>
          </div>

          <div className="item">
            <p className="label">ISIN No.</p>
            <p className="value">INE721I01024</p>
          </div>

          <div className="item">
            <p className="label">No. of Outstanding Shares</p>
            <p className="value">2,475,000,000</p>
          </div>

          <div className="item">
            <p className="label">Face Value</p>
            <p className="value">₹ 1</p>
          </div>

          <div className="item">
            <p className="label">EPS</p>
            <p className="value">₹ 49.24</p>
          </div>

          <div className="item">
            <p className="label">PE Ratio</p>
            <p className="value">38.79</p>
          </div>

          <div className="item">
            <p className="label">P/S Ratio</p>
            <p className="value">24.65</p>
          </div>

          <div className="item">
            <p className="label">Market Capitalization</p>
            <p className="value">₹ 472,725.00 Cr</p>
          </div>

          <div className="item">
            <p className="label">Book Value</p>
            <p className="value">₹ 122.64</p>
          </div>

          <div className="item">
            <p className="label">52 Week High</p>
            <p className="value">₹ 2,590.00 (21/06/25)</p>
          </div>

          <div className="item">
            <p className="label">52 Week Low</p>
            <p className="value">₹ 1,560.00 (11/04/25)</p>
          </div>

          <div className="item">
            <p className="label">Lifetime High</p>
            <p className="value">₹ 2,590.00 (21/06/25)</p>
          </div>

          <div className="item">
            <p className="label">Lifetime Low</p>
            <p className="value">₹ 162.00 (31/05/19)</p>
          </div>

          <div className="item">
            <p className="label">CIN</p>
            <p className="value">U67120MH1992PLC069769</p>
          </div>

        </div>
      </div>

      {/* =================== GRAPH =================== */}
      <div className="graph-card">
        <h2 className="section-title">NSE Share Price Performance</h2>
        <div><StockChart /></div>
       
      </div>

      {/* ================== ABOUT SECTION ================== */}
      <div class="container">
        {/* ================== OVERVIEW BUTTONS ================== */}
        <div className="tab-container">
          <button className="tab-btn">Overview</button>
          <button className="tab-btn">Balance Sheet</button>
          <button className="tab-btn">P&L Account</button>
          <button className="tab-btn">Cash Flow</button>
          <button className="tab-btn">Financial Ratios</button>
          <button className="tab-btn">Dividend History</button>
        </div>

        {/* <!-- LEFT SIDE CONTENT --> */}
        <div class="left">

          <h2>National Stock Exchange Of India (NSE) - Origin, History, Achievements & Milestones</h2>
          <p>The National Stock Exchange of India (NSE) is the country's leading stock exchange and one of the largest in the world by trading volume. Established in 1992, NSE revolutionized the Indian stock market by introducing a fully electronic, screen-based trading system that replaced the traditional open outcry method.</p>

          <h3>Origin And History Of NSE</h3>
          <p>The idea of the NSE came from the Government of India and the Securities and Exchange Board of India (SEBI) to modernize the capital markets and make them more transparent, efficient, and investor-friendly. Incorporated in 1992 and recognized as a stock exchange in 1993, NSE launched its wholesale debt market segment the same year, followed by the capital market segment in 1994. In 1995, NSE played a crucial role in establishing the National Securities Depository Limited (NSDL), which enabled dematerialized trading of shares, marking a historic shift from physical to electronic
            securities.</p>

          <h3>Achievements Of NSE</h3>
          <ul>

            <li>Over the years, NSE has become synonymous with trust, transparency, and technology in India's financial markets. Some of its key achievements include</li>
            <li>Introduction of nationwide electronic trading, making markets accessible across India.</li>
            <li>Creation of benchmark indices such as the Nifty 50, which is widely tracked by global investors</li>
            <li>Development of advanced risk management systems and faster settlement cycles.</li>
            <li>Introduction of derivatives trading in 2000, including index futures, options, and currency derivatives.</li>
            <li>Establishment of platforms like NSE EMERGE for SMEs and startups, and NSE IFSC in GIFT City for global investors.</li>
          </ul>

          <h3>Milestones Of NSE</h3>
          <ul>
            <li>1992-Incorporation of the National Stock Exchange of India</li>
            <li>1993-Recognition as a stock exchange by SEBI.</li>
            <li>1994-Launch of capital market segment and start of equity trading</li>
            <li>1995-Introduction of NSDL for dematerialization of shares.</li>
            <li>2000-Launch of derivatives trading (index futures and options)..</li>
            <li>2012-Launch of NSE EMERGE, a platform for SMEs.</li>
            <li>2020 onwards - NSE becomes one of the world's largest exchanges in derivatives trading volume.</li>
            <li>2023-Launch of Social Stock Exchange to support social enterprises and NGOs.</li>
          </ul>

          <h3>NSE Today</h3>
          <p>Today, the National Stock Exchange of India is not just the backbone of the Indian stock market but also a globally recognized financial marketplace. With millions of investors and traders, NSE continues to drive innovation in equity, derivatives, debt, and ETF markets, making India's financial ecosystem more robust and globally competitive.</p>

          <h3>NSE Share Price, Unlisted Share Details As Of March 31, 2025</h3>

          {/* <!-- Responsive Grid Table --> */}
          <div class="grid-table">
            <div>NSE Outstandings Share:</div><div>2475000000</div>
            <div>Face Value of NSE Unlisted Share</div><div>Rs. 1 Per Equity Share</div>
            <div>ISIN of NSE Unlisted Share:</div><div>INE721101024</div>
            <div>Lot Size of NSE Linlisted Share:</div><div>500 Shares</div>
            <div>NSE Share Price:</div><div>Rs. 2320</div>
            <div>PAN Number of NSE:</div><div>AAAON1797L</div>
            <div>GST Number of NSE:</div><div>27AAACN1797L120</div>
          </div>

          <h3>NSE Incorporation Details</h3>

          <div class="grid-table">
            <div>National Stock Exchange of India Limited CIN Number:</div><div>U67120MH1992PLC069769</div>
            <div>National Stock Exchange of India Limited Registration Date</div><div>27 November 1992</div>
            <div>Category/Sub-Category of National Stock Exchange of India Limited</div><div>Limited by Shares/ Non-govt company</div>
            <div>National Stock Exchange of India Limited Registered Office Address</div><div>National Stock Exchange of India Limited, "Exchange Plaza" Plot No. C-L Block 'G, Bandra-Kurla Complex Bandra (East), Mumbai 400051</div>
            <div>National Stock Exchange of India Limited Registrar & Transfer Agent Address & Contact Details</div><div>Link Intime India Private LimitedC-101, 247 Park, LBS Marg, Vikhroli (West), Mumbai-400083</div>
          </div>

          <h3>NSE Board of Directors</h3>
          <ul>
            <li>Mr. Girish Chandra Chaturvedi, Chairman, and Public Interest Director</li>
            <li>Mr. Vikram Limaye, Managing Director and CEO</li>
            <li>Ms. Anuradha Rao, Public Interest Director</li>
            <li>Mr. K. Narasimha Murthy, Public Interest Director</li>
            <li>Prof. S Sudarshan, Public Interest Director</li>
            <li>Ms. Mona Bhide, Public Interest Director</li>
            <li>Ms. Sunita Sharma, Shareholder Director</li>
            <li>Mr. Veneet Nayat, Shareholder Director</li>
          </ul>
          <div class="section">
            <h2>NSE Principal Business Activities</h2>

            <table class="styled-table">
              <tr>
                <th>Name and Description of main products/services</th>
                <th>NIC Code of the product/service*</th>
                <th>% to the total turnover of the Company</th>
              </tr>
              <tr>
                <td>Stock Exchange</td>
                <td>6611</td>
                <td>100%</td>
              </tr>
            </table>
          </div>

          <div class="section">
            <h2>NSE Shareholding Pattern (As Of 31-03-2025)</h2>

            <table class="styled-table">
              <tr>
                <th>S. No.</th>
                <th>Shareholder’s Name</th>
                <th>No. of Shares</th>
                <th>% of total Shares of the company</th>
              </tr>
              <tr>
                <td>1</td>
                <td>Promoter</td>
                <td>-</td>
                <td>-</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Public Shareholding</td>
                <td>247500000</td>
                <td>100%</td>
              </tr>
              <tr>
                <td colspan="2"><strong>Total</strong></td>
                <td><strong>247500000</strong></td>
                <td><strong>100%</strong></td>
              </tr>
            </table>
          </div>

          <div class="section">
            <h2>Stock Exchange Industry Outlook</h2>

            <p>
              The National Stock Exchange of India Ltd (NSE) is positioned favorably in the industry outlook.
              With its strong market presence, the NSE continues to play a vital role in India's financial
              landscape. The exchange is poised for growth due to factors such as increasing investor participation,
              technological advancements, and the overall development of the Indian economy. NSE’s diverse range
              of products and services, including equities, derivatives, mutual funds, and debt instruments,
              caters to a wide range of investor needs. Furthermore, the focus on digitization and government
              initiatives promoting financial inclusion is expected to drive retail investor participation.
              The exchange is also likely to benefit from increasing institutional participation and foreign
              investments in the Indian markets.
            </p>

            <ul>
              <li><strong>NSE Unlisted Shares — Frequently Asked Questions (WWIIPL)</strong></li>
            </ul>

            <h3>1. What Is The Lot Size For NSE Unlisted Shares?</h3>
            <p>The minimum lot size for buying NSE unlisted shares is <strong>100 shares.</strong></p>

            <h3>2. How To Check The Price Performance Of NSE Unlisted Shares?</h3>
            <p>
              You can track the financials and price performance of NSE unlisted shares directly on WWIIPL’s website:
              <strong>NSE Unlisted Shares Price Performance</strong>.
            </p>

            <h3>3. How Is The Price Of NSE Unlisted Shares Determined?</h3>
            <p>
              NSE unlisted share prices depend on <strong>financial performance, revenue growth, market
                demand & supply, investor sentiment, and future IPO potential.</strong>
            </p>

            <h3>4. How Long Does It Take To Complete The Process Of Buying NSE Unlisted Shares?</h3>
            <p>
              Once documentation and payment are complete, NSE unlisted shares are usually credited to the
              buyer’s demat account within <strong>24 working hours.</strong>
            </p>

            <h3>5. Is Investing In NSE Unlisted Shares A Good Idea?</h3>
            <p>
              NSE is the backbone of India's capital markets and one of the most profitable financial institutions. Many investors see its unlisted shares as a high-potential pre-IPO opportunity. However, you should always consult your financial advisor or
              CA before making investment decisions
            </p>

            <h3>6. How Can I Buy NSE Unlisted Shares Through WWIPL?</h3>
            <p>You can purchase NSE shares via our online platform (www.wwipl.com) or offline with the help of our customer support team. WWIPL ensures a secure, transparent, and guided buying process.</p>

            <h3>7. What Documents Are Required To Buy NSE Unlisted Shares?</h3>
            <p>You need to provide:</p>
            <p>Aadhar Card</p>
            <p>PAN Card</p>
            <p>Cancelled Cheque</p>
            <p>Client Master List (CML) copy</p>
            <p>These documents are required for KYC and regulatory compliance.</p>

            <h3>8. Are There Any Additional Charges For Buying NSE Unlisted Shares Through WWIPL?</h3>
            <p>No. WWIPL does not charge any extra fees for purchasing NSE shares. The cost is limited to the share price agreed between buyer and seller.</p>

            <h3>9. What Was The Recent Bonus Issue Of NSE Unlisted Shares?</h3>
            <p>NSE announced a 4:1 bonus issue for its shareholders. This means that for every 1 share held, investors received 4 additional shares. The record date for the bonus was August 13, 2025.</p>

            <h3>10. What Is The Face Value Of NSE Shares?</h3>
            <p>The face value of NSE unlisted shares is 11 per equity share.</p>

            <h3>11. Where Can I Find The Annual Reports Of NSE?</h3>
            <p>The annual reports of NSE are available on WWIPL's website (www.wwipl.com) and also on the official NSE India website.</p>

            <h3>12. Who Are The Major Shareholders Of NSE?</h3>
            <p>Some of the major shareholders of NSE include:</p>
            <p>Life Insurance Corporation of India (LIC)</p>
            <p>State Bank of India (SBI)</p>
            <p>India Infoline Limited</p>
            <p>Stock Holding Corporation of India Limited</p>

            <h3>13. Why Should I Invest In NSE Unlisted Shares Through WWIPL Instead Of Waiting For The IPO?</h3>
            <p>Investing in NSE before its IPO allows you to enter at attractive valuations. With WWIPL's secure transactions, verified pricing, and trusted settlement process, you can capture potential pre-IPO gains that may not be available after listing.</p>

            <h3>14. How Does WWIPL Ensure Transparency In NSE Unlisted Share Transactions?</h3>
            <p>WWIPL follows a 100% documented and legal process. All trades are executed via demat transfers, transparent pricing, and secure contracts, ensuring investors avoid grey-market risks.</p>

            <h3>15. What Makes NSE Unlisted Shares Attractive For HNIS And Institutions?</h3>
            <p>NSE is India's largest stock exchange with multiple revenue streams like trading, clearing, listing, and data services. For HNIs and institutions, its shares provide stable returns, lower risk, and long-term value creation compared to startups.</p>

            <h3>16. How Does WWIPL Help First-Time Investors In Unlisted Shares?</h3>
            <p>WWIPL provides end-to-end guidance, from explaining valuations to documentation and seamless transfer of shares. Our support ensures even first-time investors can invest confidently and without confusion.</p>

            <h3>17. Can Investing In NSE Unlisted Shares Improve Portfolio Diversification?</h3>
            <p>Yes. NSE unlisted shares are linked to the financial infrastructure of India and are less correlated with market volatility. Adding them via WWIPL can strengthen portfolio stability and long-term wealth creation.</p>

            <h3>18. How Does WWIPL Help In Price Discovery For NSE Unlisted Shares?</h3>
            <p>WWIPL tracks real-time demand & supply, private deals, and institutional activity to ensure investors buy or sell NSE shares at the most accurate and fair value.</p>

            <h3>19. What Is The Liquidity Scenario For NSE Unlisted Shares, And How Does WWIPL Support Exits?</h3>
            <p>NSE unlisted shares are less liquid compared to listed shares, but WWIPL, maintains a large buyer-seller network, enabling investors to exit smoothly and at fair valuations.</p>

            <h3>20. How Is WWIPL Different From Grey Market Brokers?</h3>
            <p>Grey market brokers operate without documentabon or compliance, exposing investors to counterparty risks. WWIPL, on the other hand, provides legal contracts, secure payments, transparent billing, and direct demat transfers, making it the safest platform for unlisted shares.</p>

            <h3>21. What Role Does WWIPL Play In Educating Investors About NSE Unlisted Shares?</h3>
            <p>WWIPL regularly publishes research reports, market insights, and share price updates, enabling investors to make data-backed decisions instead of relying on speculation.</p>

            <h3>22. Why Do Smart Investors Prefer WWIPL For NSE And Other Pre-IPO Opportunities?</h3>
            <p>WWIPL is India's most trusted platform for unlisted, pre-IPO, and delisted shares. Investors prefer WWIPL for its exclusive deals, reliable pricing, wide network, and quick execution, making it the go-to choice for serious wealth creation</p>

          </div>

        </div>
      </div>
      {/* <!-- RIGHT SIDE CONTENT --> */}
      <div className="about-card">
        <div class="right">

          <div class="graph-box">
            <h4>NSE India Segment Revenue</h4>
            <div><SegmentRevenueChart /></div>
          </div>

          <div class="button-list">
            <div class="financial-card">
              <h3>NSE Financials For Q4 Of The Year 2024-25</h3>
              <button class="download-btn">
                Download <i class="fa-solid fa-file-pdf"></i>
              </button>
            </div>

            <div class="financial-card">
              <h3>NSE Financials 2023–24 Q1</h3>
              <button class="download-btn">
                Download <i class="fa-solid fa-file-pdf"></i>
              </button>
            </div>

            <div class="financial-card">
              <h3>NSE Financial March 31, 2025</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>NSE Financial March 2024-2025</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>NSE Annual Report 2024-2025</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>NSE Annual Report 2023-2024</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>NSE Annual Report 2022-2023</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>NSE Annual Report 2021-2022</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>NSE Annual Report 2020-2021</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <h3>NSE Research Reports</h3>

            <div class="financial-card">
              <h3>NSE Research Reports 2023-24</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>NSE Investor presentation March 2025</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <div class="financial-card">
              <h3>2025</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <h1>Corporate Actions</h1>
            <div class="financial-card">
              <h3>NSC Corporate Action 2023</h3>
              <button class="download-btn">
                Download
              </button>
            </div>
            <h1>Recent News</h1>
            <div class="recent-news-card">
              <h3>BSE Shares Tumble 6% After NSE Moves Stock Under ASM Framework: What Investors...</h3>
              <span>Created at 11 Jun 2025 12:30</span>
            </div>
            <div class="recent-news-card">
              <h3>Will look into NSE IPO issue, says SEBI Chairman Tuhin Kanta Pandey</h3>
              <span>Created at 24 Mar 2025 20:26</span>
            </div>
            <div class="recent-news-card">
              <h3>NSE elevates its performance, After BSE Advancements in market share</h3>
              <span>Created at 18 Apr 2024 00:15</span>
            </div>
            <div class="recent-news-card">
              <h3>The National Stock Exchange of India (NSE) financial results for Q3 FY23</h3>
              <span>Created at 15 Feb 2023 18:58</span>
            </div>
            <div class="recent-news-card">
              <h3>IPO-bound NSE reports record profit in Q3FY22</h3>
              <span>Created at 06 Feb 2022 00:00</span>
            </div>
            
          </div>

        </div>
      </div>


    </div>
  );
}
