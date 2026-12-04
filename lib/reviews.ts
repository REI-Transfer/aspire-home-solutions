/**
 * Client reviews shown on the landing (from the client's Google and Facebook pages).
 * Edit this list to add or remove reviews; the section hides itself when it is empty.
 */
export type Review = {
  name: string
  source: "google" | "facebook"
  text: string
}

export const REVIEW_SUMMARY = {
  googleRating: "5.0",
  googleCount: 6,
  facebookRecommendPct: 100,
  facebookCount: 5,
}

export const REVIEWS: Review[] = [
  {
    name: "Mauricio Garcia",
    source: "google",
    text: "We were selling an inherited property in Sacramento and weren’t sure where to begin. Christian answered all my questions and walked us through our options and helped us understand the process.",
  },
  {
    name: "Noah",
    source: "google",
    text: "Selling my home wasn’t easy because of its condition, but Christian made the process simple. He earned my trust right away with clear, honest communication and real guidance. He handled everything smoothly from start to finish. If you want someone reliable and easy to work with, I highly recommend Christian.",
  },
  {
    name: "Eric Liu",
    source: "google",
    text: "Thank you Chris and the Aspire team! The whole process was made easy: no fees, no sleezy agents, and best of all they bought my home in AS-IS condition. I am truly grateful for all your help and getting from point A to Z. Highly recommended.",
  },
  {
    name: "Juan Carlos Trejo",
    source: "facebook",
    text: "I was overwhelmed by the condition of the property and didn’t have the time or money to fix everything before selling. Chris and Aspire Home Solutions made the process feel simple and never pressured me. I was able to sell as-is without repairs or cleaning, and the communication was great from start to finish. I’m honestly relieved it’s finally behind me and would absolutely recommend them.",
  },
  {
    name: "Isaac Price",
    source: "facebook",
    text: "I highly recommend working with Aspire Home Solutions! They treated us like family and were always there when questions arose. Thank you Christian for all your help.",
  },
  {
    name: "Edgar Chicas",
    source: "google",
    text: "Great communication from start to finish, really recommend these guys. They know what they’re doing.",
  },
]
