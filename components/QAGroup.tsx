import { QAList } from './QAList';

const qaGroup: {[key: string]: {[key: string]: string}[]} = {
  'Paimon High Yield Token (HYD)': [
    {
      question: "What is the Paimon High Yield Token (HYD)?",
      answer: "The Paimon High Yield Token (HYD) is a digital token representing ownership interest in a segregated portfolio of Paimon Fund SPC, a BVI-regulated fund. This portfolio invests primarily (90-95%) in Blackstone's Private Credit Fund (BCRED), with a smaller allocation (5-10%) to money market funds for liquidity management. HYD is designed to provide token holders with institutional-grade exposure to the attractive yield and risk-adjusted return profile of private credit, leveraging the efficiency, transparency, and accessibility of blockchain technology. It is important to note that HYD tokens and the underlying fund interests are distinct assets, each with its own specific performance characteristics and risk profile."
    },
    {
      question:"What are the fees and incentives associated with HYD?",
      answer: "Paimon charges a 1% annual management fee on the assets held within the HYD portfolio. To enhance investor returns, Paimon intends to implement a rewards program, airdropping its native governance token, $PMN, to HYD holders. This mechanism is designed to effectively offset the management fee, aligning the platform with its investors."
    },
  ],
  'Subscription, Redemption & Process': [
    {
      question: 'How do HYD subscriptions and redemptions work?',
      answer: "Subscriptions and redemptions are managed by our SEC-registered fund administrator, NAV Consulting, ensuring institutional-grade process integrity.\n   ● Subscriptions: Processed monthly. Subscription requests must be submitted by the 20th of the month to be effective on the 1st of the following month.\n   ● Redemptions: Processed quarterly. Redemption requests must be submitted according to the fund's redemption calendar.\n   ● Redemption Fee: A 2% early redemption fee applies if HYD tokens are redeemed within the first year of investment.\n   ● KYC/AML: All investors must complete KYC/AML verification.\n   ● Processing Time: Standard transaction processing typically takes 3-5 business days, subject to underlying fund operations.\n   ● Valuation: The Net Asset Value (NAV) of HYD is calculated monthly, providing regular, transparent valuation."
    },
    {
      question: "Which blockchain networks does Paimon support?",
      answer: "HYD is initially available on the BNB Chain. Paimon plans to expand support to additional leading blockchain networks, including Ethereum, Solana, and others, to enhance accessibility and interoperability within the broader digital asset ecosystem."
    }
  ],
  'Blackstone Private Credit Fund (BCRED)': [
    {
      question: "What makes Blackstone Private Credit Fund (BCRED) a unique underlying asset?",
      answer: "BCRED stands out due to several key factors:\n   ● Blackstone's Flagship Fund: It represents the core private credit offering from Blackstone, the world's largest alternative asset manager ($1.1T AUM), leveraging their preeminent global credit platform.\n   ● Consistent Strong Performance: BCRED has historically delivered attractive returns (targeting 10%+) across various market cycles, outperforming many traditional fixed-income benchmarks.\n   ● Investment Grade Ratings: The fund's quality and operational strength are recognized through investment-grade ratings from major agencies (DBRS/Morningstar, Moody’s, S&P).\n   ● Defensive Strategy & Low Volatility: BCRED focuses on senior secured, floating-rate loans to large, well-established companies across diverse sectors (500+ companies, 50+ sectors), contributing to its historically low volatility and resilience."
    },
    {
      question: "How does BCRED mitigate investment risks?",
      answer:"BCRED employs a robust risk management framework:\n   ● Extensive Diversification: The portfolio is highly diversified across hundreds of borrowers and multiple industries (e.g., software, healthcare), reducing concentration risk.\n   ● Active Monitoring & Management: A large team of dedicated investment professionals (350+) provides continuous portfolio surveillance and active management.\n   ● Structural Protections: Investments typically include protective features such as covenants (borrower requirements), call premiums (fees for early repayment), and conservative loan-to-value ratios (average LTV ~43%), providing downside protection."
    },
    {
      question: "What are BCRED's target returns and income characteristics?",
      answer: "BCRED aims for:\n   ● Target Net Returns: Approximately 10.5% annualized net returns (based on Class I share performance since inception).\n   ● Monthly Income Distributions: BCRED provides regular income, targeting an annualized distribution rate around 10.3%, primarily funded from the portfolio's cash flow."
    },
    {
      question: "Why choose Blackstone for private credit investment?",
      answer: "Blackstone Credit & Insurance is a global leader in the private credit space, distinguished by:\n   ● Scale and Reach: Managing $330 billion in credit assets with relationships spanning over 4,700 issuers globally.\n   ● Deep Experience: Possessing over 20 years of experience specifically in direct lending.\n   ● Origination Capabilities: Their scale and expertise allow them to originate and anchor large, complex financing deals, providing access to unique investment opportunities"
    },
    {
      question: "How does the Paimon High Yield Token (HYD) enhance the BCRED investment experience?",
      answer: "The Paimon High Yield Token (HYD) leverages blockchain technology to enhance the traditional BCRED investment by:\n   ● Improving Accessibility: Lowering minimum investment thresholds and simplifying access to institutional-grade private credit.\n   ● Enhancing Transparency: Providing on-chain representation of ownership.\n   ● Enabling DeFi Integration: Creating potential for future utility within the decentralized finance ecosystem (e.g., collateralization).\n   ● Offering Incentives: Providing $PMN token rewards designed to offset management fees.\n   ● Combining Strengths: Merging the robust security, compliance, and due diligence standards of TradFi with the efficiency and novel capabilities of blockchain technology."
    }
  ]
}

export const QAGroup = () => {
  return (
    <div className="mt-7 space-y-5">
      {Object.keys(qaGroup).map((group, index) => {
        return <div className='py-7 border-b last:border-0' key={index}>
          <div className='flex items-center  text-base md:text-2xl text-primary font-semibold text-start'>
            <div className='w-2 h-2 bg-[#2059FF] mr-3'></div>
            {group}
          </div>
          <QAList qaList={qaGroup[group]}/>
        </div>
      })}
    </div>
  );
};
