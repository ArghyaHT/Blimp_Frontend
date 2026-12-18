/**
 * Structured FAQ items sourced from FAQ.docx.
 * Each item supports rich answer blocks (paragraphs and bullet lists).
 */
export const FAQ_ITEMS = [
  {
    id: "why-use-blimp",
    question: "Why should I use Blimp to raise funds?",
    blocks: [
      { type: "p", text: "The benefits of using Blimp are mentioned below:" },
      {
        type: "ul",
        items: [
          "NO FEES charged by Blimp to accept donations.",
          "Accept donations from people around the world in multiple currencies.",
          "The highest number of payment options in a crowdfunding platform: UPI, Paytm, QR codes, wallets, Netbanking, credit, debit cards, direct bank transfers.",
          "There's no time limit. You can stop or pause your fundraiser whenever you'd like to.",
          "There's no minimum goal to achieve to receive funds. You receive whatever you raise (net the payment gateway fees).",
          "Withdraw funds whenever you'd like to in one or more installments.",
        ],
      },
    ],
  },
  {
    id: "setup-information",
    question: "What information do I need to provide while setting up a fundraiser?",
    blocks: [
      {
        type: "p",
        text: "To set up a fundraiser, the organizer will have to provide the following information:",
      },
      {
        type: "ul",
        items: [
          "Organizer details - Email ID, phone number (preferably one that is available on WhatsApp), Name",
          "Cause details - Goal amount, beneficiary details, fund utilization",
          "Supporting documents - Upload supporting documents to prove that the need for funds is genuine. For example - Treatment Estimate letters, college admission letters, project details, etc. will have to be uploaded once the fundraiser is live. Once the documents are uploaded, withdrawal of funds will be enabled on your fundraiser.",
        ],
      },
    ],
  },
  {
    id: "missing-payment-receipt",
    question: "I made a payment but did not receive a payment receipt",
    blocks: [
      {
        type: "p",
        text: "Payment receipts can be downloaded by logging into your Blimp account and then clicking on 'Dashboard'. All payment receipts can be found on the dashboard.",
      },
      {
        type: "p",
        text: "In case you cannot find the payment receipt in your dashboard, please reach out to blimp.org@gmail.com or drop us a message on WhatsApp at +91-9916174848 with the following details:",
      },
      {
        type: "ul",
        items: [
          "Screenshot of the payment",
          "Donor's name",
          "Donor's email ID",
          "Donor's phone number (optional)",
          "Fundraiser link to which the donation was made",
        ],
      },
      {
        type: "p",
        text: "Our support staff will track your payment and share the payment receipt with you if your payment was successful.",
      },
    ],
  },
  {
    id: "restart-fundraiser",
    question: "Can we restart a fundraiser once it has stopped?",
    blocks: [
      {
        type: "p",
        text: "Yes, we allow organizers to re-start their fundraiser. However, if you wish to re-start your fundraiser, please reach out to your respective fundraiser's manager or write to us at blimp.org@gmail.com along with the link to your fundraiser and the reason for wanting to re-start your fundraiser.",
      },
    ],
  },
  {
    id: "add-bank-account",
    question: "How can I add a bank account to withdraw funds?",
    blocks: [
      {
        type: "ul",
        items: [
          "Log in to Blimp website/App and go to My Dashboard → My Fundraisers, then click the fundraiser's name.",
          "Click Withdraw Funds.",
          "Click Add Account, then Let's Begin.",
          "Select the recipient and enter their bank details.",
          "Select the recipient. The account can belong to: The beneficiary, or an immediate family member of the beneficiary with valid relationship proof.",
          "Enter the recipient's bank details and address. If the account isn't the beneficiary's own, also select the recipient's relationship to the beneficiary.",
          "Upload the recipient's government-issued ID proof. Please upload clear images for faster processing.",
          "Upload the relationship proof document.",
        ],
      },
    ],
  },
  {
    id: "exchange-rates",
    question: "Why are the exchange rates lower than real-time values?",
    blocks: [
      {
        type: "p",
        text: "We assure you that the exchange rate you see at the time of donation is purely notional - funds raised in all foreign currencies (we support around 12+ international currencies apart from INR) are held in our US custodian account and transferred as $ when the organizers request the same.",
      },
      {
        type: "p",
        text: "The exchange rate they receive in Rupees is based on the date of receipt of funds through their bank. For example, the current (27-04-2021) notional FX rate on site is 52 INR / SGD whereas the equivalent FX rate at the time of transfer (on 27-04-2021) to the recipient is around ~ 55 INR / SGD.",
      },
      {
        type: "p",
        text: "The notional value of keeping a slightly lower exchange rate for display is to ensure that fundraisers don't suffer from a shortage should there be a fluctuation/volatility in currency movements. So, we are conservative with our display. Please note that we make no money directly or indirectly in FX arbitrages or floats associated with it.",
      },
    ],
  },
  {
    id: "tip-refund",
    question: "Tip added in donation amount by mistake. Can a refund of tip be issued or included in the donation?",
    blocks: [
      {
        type: "p",
        text: "Yes. We understand that you may have included the tip amount while making the donation. Do not worry. The tip amount can be refunded back to you or can be added to your donation itself. Please write to us at blimp.org@gmail.com and our team will help you out accordingly.",
      },
    ],
  },
  {
    id: "what-is-blimp",
    question: "What is Blimp?",
    blocks: [
      {
        type: "p",
        text: "Blimp is a free fundraising platform for individuals, charities, and organizations to raise money for their needs and causes. Most people use crowdfunding to raise money for themselves, for friends and family, for their favourite charity, and for causes of national and/or social importance.",
      },
      {
        type: "p",
        text: "Blimp charges NO platform fees on donations.",
      },
    ],
  },
  {
    id: "contact-donors",
    question: "I want to contact the donors of my fundraiser. How can I do this?",
    blocks: [
      {
        type: "p",
        text: "Blimp does not share contact details of the donors due to its privacy policy. However, we do allow organizers to post updates, which reaches all the donors of fundraisers.",
      },
    ],
  },
  {
    id: "insufficient-funds",
    question: "What happens if enough funds aren't raised for a cause?",
    blocks: [
      {
        type: "p",
        text: "We understand that crowdfunding is not easy and at times, organizers may not be able to reach the fundraising target. Keeping this in mind, we have embedded write-up agents like Grammarly and advise users to design the campaigns properly with good quality images and furnish proper progress reports that will encourage donors more to help reach the desired goal.",
      },
    ],
  },
  {
    id: "stop-fundraiser",
    question: "How to stop a fundraiser?",
    blocks: [
      {
        type: "p",
        text: "You can stop your fundraiser at any time during the process of your fundraiser. Once you log into your Blimp fundraiser, click on More → Edit settings.",
      },
      {
        type: "p",
        text: "You will then find an option to stop your fundraiser. Please note that you will be asked to mention the reason for stopping the fundraiser.",
      },
    ],
  },
  {
    id: "delete-fundraiser",
    question: "How to delete a fundraiser?",
    blocks: [
      {
        type: "p",
        text: "Fundraisers on Blimp can be deleted only before they are reviewed by our team. If a fundraiser has received donations and is approved by our team, it cannot be deleted. However, these fundraisers can be made private.",
      },
      {
        type: "p",
        text: "A private fundraiser is a fundraiser that is visible only to the people who have the link to the fundraiser.",
      },
    ],
  },
  {
    id: "download-donor-list",
    question: "I want to see the names and payment details of all donors of my fundraiser. Where can I see this?",
    blocks: [
      {
        type: "p",
        text: "You may log into your fundraiser and click on the \"More\" icon and select Download donor list. An email with a list of donor details will be sent to your Blimp registered email ID.",
      },
    ],
  },
  {
    id: "edit-story",
    question: "Can I edit my story after submission?",
    blocks: [
      {
        type: "p",
        text: "Yes, any user will be able to make changes to an existing story before approval. A user can go to account management or user profile and find the edit campaign option to make the necessary changes. To make a compelling story, use our AI writing tool marked in green.",
      },
    ],
  },
];
