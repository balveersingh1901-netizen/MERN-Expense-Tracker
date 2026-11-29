import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* ================= HEADER ================= */}

      <header className="home-header">

        <h1>Expense Tracker</h1>

        <nav>
          <a href="/login">Login</a>
          <a href="/signup">Sign Up</a>
        </nav>

      </header>


      {/* ================= HERO SECTION ================= */}

      <main className="home-content">

        <div className="hero-badge">
          ✦ Smart Money Management
        </div>

        <h2>
          Take Control
          <br />
          of Your Finances
        </h2>

        <p>
          Track your income, manage your expenses,
          <br />
          and achieve your financial goals with ease.
        </p>

        <div className="home-buttons">

          <a href="/login">
            Get Started
          </a>

          <a href="/signup">
            Create Account
          </a>

        </div>


        {/* ================= FINANCE CARDS ================= */}

        <div className="finance-preview">

          <div className="preview-card balance-preview">

            <span>Total Balance</span>

            <strong>
              $24,580.00
            </strong>

            <small>
              ↗ 12.5% this month
            </small>

          </div>


          <div className="preview-card income-preview">

            <div className="preview-icon">
              ↗
            </div>

            <div>
              <span>Income</span>

              <strong>
                +$5,240
              </strong>
            </div>

          </div>


          <div className="preview-card expense-preview">

            <div className="preview-icon">
              ↘
            </div>

            <div>
              <span>Expenses</span>

              <strong>
                -$1,840
              </strong>
            </div>

          </div>

        </div>


        {/* ================= FEATURES ================= */}

        <div className="home-features">

          <div className="home-feature">

            <div className="home-feature-icon">
              ✓
            </div>

            <div>
              <h3>Secure</h3>
              <p>Your financial data stays protected.</p>
            </div>

          </div>


          <div className="home-feature">

            <div className="home-feature-icon">
              ◕
            </div>

            <div>
              <h3>Analyze</h3>
              <p>Understand where your money goes.</p>
            </div>

          </div>


          <div className="home-feature">

            <div className="home-feature-icon">
              ◎
            </div>

            <div>
              <h3>Achieve</h3>
              <p>Reach your financial goals faster.</p>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Home;