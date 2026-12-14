const links = [
  ['projects', 'Projects'], ['tech-stack', 'Stack'], ['experience', 'Experience'],
  ['about', 'About'], ['contact', 'Contact']
];

export default function Navigation() {
  return (
    <nav className="site-nav">
      <a href="#home" className="font-black text-xl tracking-tight text-red-500">HATMAN</a>
      <div className="flex gap-4 sm:gap-7 text-sm font-semibold">
        {links.map(([id, label]) => (
          <a key={id} href={'#' + id} className="hover:text-red-400">{label}</a>
        ))}
      </div>
    </nav>
  );
}
