import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact" className="wrap py-20">
      <h2 className="text-3xl font-bold mb-6">Let’s talk</h2>
      <a className="action" href={portfolioData.social.twitter}>Find me on X <ArrowUpRight size={18}/></a>
    </section>
  );
}
