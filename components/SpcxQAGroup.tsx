import { QAList } from './QAList';

const qaGroup: { [key: string]: { [key: string]: string }[] } = {
  'General Information': [
    {
      question: 'What is Paimon SpaceX SPV Token (SPCX)?',
      answer:
        "SPCX is a digital token representing ownership interest in a British Virgin Islands (BVI) based Special Purpose Vehicle (SPV). This BVI SPV invests in our partnered venture capitals in the United States, which in turn invest in SpaceX. Through this structure, token holders gain indirect exposure to SpaceX's growth potential while benefiting from Paimon's expertise in tokenizing premium alternative assets.",
    },
    {
      question: 'What is SpaceX?',
      answer:
        "Space Exploration Technologies Corp. (SpaceX) is a leading aerospace manufacturer and space transportation company founded in 2002 by Elon Musk. Headquartered in Hawthorne, California, SpaceX has revolutionized the space industry through innovations like reusable rockets (Falcon 9, Falcon Heavy), the Starlink satellite internet constellation, and development of the Starship interplanetary transport system. The company's mission is to make life multiplanetary and reduce the cost of space access through reusability.",
    },
    {
      question: 'What makes SpaceX a compelling investment opportunity?',
      answer:
        'SpaceX has demonstrated exceptional growth, with 2023 revenue reaching $9 billion (89% year-over-year growth) and 2024 estimated revenue of $14.2 billion (63% year-over-year growth). The company has raised approximately $9.74 billion across multiple funding rounds and achieved a valuation of approximately $350-360 billion as of December 2024. Key business drivers include the rapidly expanding Starlink global subscriber base, market dominance in commercial and government launch contracts, and first-mover advantage in reusability and orbital infrastructure.',
    },
    {
      question: 'How does Paimon provide access to SpaceX investment?',
      answer:
        'Paimon bridges real-world private equity assets to on-chain markets through tokenization technology. By creating a legal structure through an SPV holding the actual SpaceX shares, Paimon enables global access to this late-stage venture equity opportunity that would typically be inaccessible to most investors. The tokens represent economic rights to the underlying securities, allowing for fractional ownership and potential secondary market liquidity.',
    },
  ],
  'Investment Structure': [
    {
      question: 'How is the SPCX token structured?',
      answer:
        "The SPCX token represents fractional ownership in the underlying BVI SPV that invests in venture capital funds with SpaceX exposure. Each token corresponds to a portion of the SPV's holdings.",
    },
    {
      question: 'What rights do SPCX token holders have?',
      answer:
        "SPCX tokens provide economic exposure only to SpaceX's performance and do not confer voting rights. The value of the tokens is directly tied to the performance of the underlying SpaceX shares held by the SPV structure. Standard investment disclaimers apply, including jurisdictional eligibility requirements.",
    },
    {
      question: 'What blockchain technology does SPCX use?',
      answer:
        'Currently, SPCX tokens are deployed on the BNB Chain. Paimon plans to expand to additional blockchains in the future, including Hashkey, Plume, and others. The tokens are backed by fully audited smart contracts deployed on these blockchains.',
    },
  ],
  'Financial Considerations': [
    {
      question: 'What are the fee structures for SPCX?',
      answer:
        "Paimon charges a 1% management fee at the BVI SPV level. This fee will be calculated at liquidation. Additionally, Paimon's partnered venture capitals may charge various management fees, subscription fees, and incentive fees according to market standards. These fees enable Paimon to maintain high-quality services and access to premium investment opportunities.",
    },
    {
      question: 'Can I redeem my SPCX tokens before liquidation?',
      answer:
        "No. Paimon will offer buyback options only when the underlying SPV experiences liquidation events, such as an IPO or acquisition of SpaceX. These events are expected to occur within the next 2-10 years. Before such events, investors cannot redeem their tokens directly from Paimon. However, secondary trading may be enabled via Paimon's platform, providing potential liquidity options.",
    },
    {
      question: ' What is the expected return on investment?',
      answer:
        "While past performance does not guarantee future results, SpaceX's valuation has grown significantly over time. Based on various growth scenarios for 2028:\n- Conservative case: 20% CAGR (2023-28), $49B revenue, 12x multiple, $587B valuation\n- Base case: 45% CAGR, $88B revenue, 15x multiple, $1.32T valuation\n- Optimistic case: 65% CAGR, $134B revenue, 20x multiple, $2.67T valuation\nThe current $350-360B valuation already reflects strong investor confidence, but modeled scenarios suggest significant potential upside, with the base case representing a 3.7x return (32% IRR) by 2028.",
    },
  ],
  'Risk Factors': [
    {
      question: 'What are the main risks associated with investing in SPCX?',
      answer:
        "Key risks include:\n- Slower-than-expected Starlink adoption\n- Capital intensity requirements for Starship and LEO infrastructure development\n- Regulatory or geopolitical setbacks affecting SpaceX operations\n- Competition from other satellite networks (e.g., Amazon's Kuiper, OneWeb)\n- Illiquidity risk due to the long-term nature of the investment\n- General market risks affecting private equity valuations",
    },
    {
      question: 'How does Paimon mitigate these risks?',
      answer:
        'Paimon mitigates risks through several mechanisms:\n- Partnering with established venture capital firms with deep expertise in aerospace and technology investments\n- Securing discounted supply of secondary shares through long-standing relationships\n- Maintaining high governance standards and transparency through regular reporting\n- Diversifying across multiple venture capital partners to reduce concentration risk\n- Implementing robust legal structures to protect investor interests',
    },
  ],
  'Transparency And Governance': [
    {
      question: 'How does Paimon ensure transparency for SPCX token holders?',
      answer:
        'Paimon is committed to maintaining the highest level of governance and transparency. The company will routinely publish:\n- SPV annual audit reports\n- Quarterly administration reports\n- Updates on significant developments related to SpaceX\n- Information about the underlying venture capital investments\nAs a fiduciary, Paimon adheres to strict standards of conduct and places investor interests first in all decision-making processes',
    },
    {
      question: 'How does Paimon source its SpaceX shares?',
      answer:
        'Paimon has established long-standing relationships with its partners (Paimon Global Unicorn Alliance), enabling access to discounted secondary shares of SpaceX. This network of venture capital firms, private equity funds, and family offices in Silicon Valley and New York provides Paimon with privileged access to investment opportunities that would typically be unavailable to retail investors.',
    },
  ],
  'Technical Aspects': [
    {
      question: 'How do I purchase SPCX tokens?',
      answer:
        "SPCX tokens can be purchased through Paimon's platform using USDC. Settlement and ownership verification are handled via audited smart contracts, ensuring secure and transparent transactions.",
    },
    {
      question: 'On which blockchains are SPCX tokens available?',
      answer:
        "Currently, SPCX tokens are available on the BNB Chain. Paimon plans to expand to additional blockchains in the future, including Hashkey, Plume, and others. Updates on new chain integrations will be announced through Paimon's official communication channels.",
    },
    {
      question: 'Can I trade SPCX tokens on secondary markets?',
      answer:
        "Secondary trading is enabled via Paimon's platform, providing potential liquidity options for token holders. However, investors should be aware that liquidity may be limited compared to publicly traded securities, and the value of tokens will be subject to market demand and supply dynamics.",
    },
  ],
  'About Paimon': [
    {
      question: "What is Paimon's broader mission?",
      answer:
        'Paimon aims to democratize access to premium U.S. alternative assets that were previously exclusive to institutional investors. The company bridges the gap between traditional finance and decentralized finance, making elite investment opportunities accessible to a broader audience.',
    },
    {
      question: 'What other products does Paimon offer?',
      answer:
        'In addition to SPCX, Paimon offers other tokenized investment products, including:\n- Paimon High Yield Token (HYD): Primarily invested in Blackstone Private Credit Fund (BCRED), offering approximately 10.5% annual returns with less than 3% maximum drawdown\n- Private Equity Co-Investment Fund: Offering access to top-tier private equity opportunities\n- Elite Technology Companies: Secondary shares of top unicorn companies through partner funds\n- Real Asset Investments: Including aircraft leasing and luxury private jets',
    },
  ],
  'Future Outlook': [
    {
      question: 'What are the potential exit scenarios for SPCX investors?',
      answer:
        'The primary exit scenarios include:\n- SpaceX Initial Public Offering (IPO)\n- Acquisition of SpaceX by another company\n- Secondary market sales of the underlying SpaceX shares\n- Buyback options offered by Paimon during liquidation events',
    },
    {
      question: "What developments might impact SpaceX's future valuation?",
      answer:
        "Key catalysts that could positively impact SpaceX's valuation include:\n- Continued expansion of the Starlink subscriber base globally\n- Successful development and commercialization of Starship\n- New government and defense contracts (DoD, NASA, ESA)\n- Advancements in Mars colonization plans\n- Development of new revenue streams from orbital infrastructure",
    },
    {
      question:
        'How will token holders be informed about important developments?',
      answer:
        "Paimon will maintain regular communication with token holders through:\n- Quarterly reports on the SPV's performance\n- Annual audit reports\n- Special announcements regarding significant developments at SpaceX\n- Updates on potential liquidation events or exit opportunities\n- Educational content about the space industry and SpaceX's position within it",
    },
  ],
};

export const SpcxQAGroup = () => {
  return (
    <div className="mt-7 space-y-5">
      {Object.keys(qaGroup).map((group, index) => {
        return (
          <div className="py-7 border-b last:border-0" key={index}>
            <div className="flex items-center  text-base md:text-2xl text-primary font-semibold text-start">
              <div className="w-2 h-2 bg-[#2059FF] mr-3"></div>
              {group}
            </div>
            <QAList qaList={qaGroup[group]} />
          </div>
        );
      })}
    </div>
  );
};
