import Container from '@/components/Container';import SectionHeading from '@/components/SectionHeading';import FAQAccordion from '@/components/FAQAccordion';import {faqs} from '@/data/faqs';
export const metadata={title:'FAQ | NarostackDigital'};
export default function FAQ(){return <section className="py-16"><Container><SectionHeading title="Frequently Asked Questions" subtitle="Answers about products, payments, delivery, support, cloud services, security, custom development, refunds, and one-time purchases."/><FAQAccordion items={faqs}/></Container></section>}
