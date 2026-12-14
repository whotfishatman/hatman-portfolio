import { ArrowDown, BookOpen } from 'lucide-react';
import { portfolioData as data } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <p className="eyebrow">{data.hero.title}</p>
        <h1>{data.hero.name}<span>.</span></h1>
        <p className="max-w-lg text-lg text-neutral-300">
          I’ve spent 8+ years building banking software. I turn legacy systems into smaller services with Java and Spring Boot.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a className="action" href="#projects">View projects <ArrowDown size={18}/></a>
          <a className="action secondary" href={data.social.medium}><BookOpen size={18}/> Writing</a>
        </div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 500 440" className="portrait">
        <defs>
          <linearGradient id="sun" x2="0" y2="1">
            <stop stopColor="#ff4937"/><stop offset="1" stopColor="#950015"/>
          </linearGradient>
          <pattern id="lines" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M0 0H6" stroke="#141414" strokeOpacity=".45"/>
          </pattern>
        </defs>
        <circle cx="250" cy="220" r="203" fill="url(#sun)"/>
        <circle cx="250" cy="220" r="203" fill="url(#lines)"/>
        <g fill="#141414">
          <path d="M0 440L48 381 160 326 121 269 184 279 163 174 338 167 320 277 390 256 351 326 464 383 500 440Z"/>
          <g transform="rotate(-9 250 180)">
            <path d="M135 178L170 69Q175 53 201 59L257 74 316 65Q333 63 339 81L368 181Z"/>
            <ellipse cx="250" cy="181" rx="217" ry="24"/>
            <path fill="#a2151b" d="M145 149Q249 166 361 145L364 158Q246 177 141 157Z"/>
          </g>
        </g>
        <path fill="#ff4439" d="M184 219L236 230 211 232ZM266 226L319 206 291 225ZM167 200L187 240 179 234ZM324 229L304 282 317 267ZM144 286L237 386 186 314ZM368 277L267 398 325 315Z"/>
        <path fill="#343434" d="M188 257L250 233 311 247 251 243ZM194 269L250 249 302 258 250 257ZM204 281L250 264 294 270 250 272Z"/>
      </svg>
    </section>
  );
}
