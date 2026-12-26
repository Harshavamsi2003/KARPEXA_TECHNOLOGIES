// // src/components/Footer.jsx
// import { Link } from 'react-router-dom';
// import { brand, footerLinks } from '../data/content';
// import '../styles/footer.css';

// const Mark = () => (
//   <img
//     src="/brand/karpexa-mark.png"
//     alt=""
//     aria-hidden="true"
//     width="32"
//     height="32"
//     style={{ width: 32, height: 32, objectFit: 'contain', display: 'block' }}
//   />
// );


// export default function Footer() {
//   const year = new Date().getFullYear();

//   return (
//     <footer className="section foot section--flush-b" data-theme="obsidian">
//       <div className="aurora aurora--faint" aria-hidden="true"><span /><span /><span /></div>

//       <div className="container rel">
//         <div className="foot__top">
//           <div className="foot__brandcol">
//             <Link to="/" className="foot__brand" aria-label={`${brand.full} home`}>
//               <Mark /><span>{brand.name}</span>
//             </Link>
//             <p className="foot__pitch">{brand.tagline}</p>
//           </div>

//           {Object.entries(footerLinks).map(([heading, links]) => (
//             <div key={heading}>
//               <p className="foot__h">{heading}</p>
//               <nav className="foot__list">
//                 {links.map((l) => <Link key={l.to + l.label} to={l.to}>{l.label}</Link>)}
//               </nav>
//             </div>
//           ))}

//           <div className="foot__contact-col">
//             <p className="foot__h">Get in touch</p>
//             <div className="foot__contact">
//               <a href={`mailto:${brand.email}`}>{brand.email}</a>
//               <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a>
//               <address>
//                 {brand.address.line1}<br />
//                 {brand.address.line2}<br />
//                 {brand.address.city} {brand.address.postal}
//               </address>
//               <span className="status"><span className="status__dot" />Support desk online</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="foot__mark" aria-hidden="true">{brand.name}</div>

//       <div className="container">
//         <div className="foot__bar">
//           <span>© {year} {brand.legal}. All rights reserved.</span>
//           <nav className="foot__legal">
//             <Link to="/capabilities">Capabilities</Link>
//             <Link to="/sectors">Sectors</Link>
//             <Link to="/company">About us</Link>
//             <Link to="/contact">Contact</Link>
//           </nav>
//         </div>
//       </div>
//     </footer>
//   );
// }




import { Link } from 'react-router-dom';
import { brand, footerLinks } from '../data/content';
import '../styles/footer.css';

const Mark = () => (
  <img
    src="/brand/karpexa-mark.png"
    alt=""
    aria-hidden="true"
    width="32"
    height="32"
    style={{ width: 32, height: 32, objectFit: 'contain', display: 'block' }}
  />
);

const DEFAULT_OFFICE_HOURS = [
  { day: 'Monday', time: '10 AM – 8 PM' },
  { day: 'Tuesday', time: '10 AM – 8 PM' },
  { day: 'Wednesday', time: '10 AM – 8 PM' },
  { day: 'Thursday', time: '10 AM – 8 PM' },
  { day: 'Friday', time: '10 AM – 8 PM' },
  { day: 'Saturday', time: 'Closed' },
  { day: 'Sunday', time: 'Closed' },
];

function getCompactOfficeHours(hours) {
  const weekdays = hours.filter((item) =>
    ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(item.day)
  );

  const weekends = hours.filter((item) =>
    ['Saturday', 'Sunday'].includes(item.day)
  );

  const getTime = (days) => {
    const times = [...new Set(days.map((item) => item.time))];
    return times.length === 1 ? times[0] : 'See daily schedule';
  };

  return [
    { label: 'Mon – Fri', time: getTime(weekdays) },
    { label: 'Sat – Sun', time: getTime(weekends) },
  ].filter((item) => item.time);
}

export default function Footer() {
  const year = new Date().getFullYear();

  const officeHours = getCompactOfficeHours(
    brand.officeHours || DEFAULT_OFFICE_HOURS
  );

  return (
    <footer className="section foot section--flush-b" data-theme="obsidian">
      <div className="aurora aurora--faint" aria-hidden="true">
        <span /><span /><span />
      </div>

      <div className="container rel">
        <div className="foot__top">
          <div className="foot__brandcol">
            <Link to="/" className="foot__brand" aria-label={`${brand.full} home`}>
              <Mark />
              <span>{brand.name}</span>
            </Link>

            <p className="foot__pitch">{brand.tagline}</p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="foot__h">{heading}</p>

              <nav className="foot__list">
                {links.map((l) => (
                  <Link key={l.to + l.label} to={l.to}>
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}

          <div className="foot__contact-col">
            <p className="foot__h">Get in touch</p>

            <div className="foot__contact">
              <a href={`mailto:${brand.email}`}>{brand.email}</a>

              <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>
                {brand.phone}
              </a>

              <address>
                {brand.address.line1}<br />
                {brand.address.line2}<br />
                {brand.address.city}, {brand.address.postal}
              </address>

              <a
                href={brand.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View office location
              </a>

              <div className="foot__hours">
                <p className="foot__h">Office hours</p>

                <div className="foot__hours-list">
                  {officeHours.map((item) => (
                    <div className="foot__hours-row" key={item.label}>
                      <span className="foot__hours-day">{item.label}</span>
                      <span className="foot__hours-time">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <span className="status">
                <span className="status__dot" />
                Support desk online
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="foot__mark" aria-hidden="true">{brand.name}</div>

      <div className="container">
        <div className="foot__bar">
          <span>© {year} {brand.legal}. All rights reserved.</span>

          <nav className="foot__legal">
            <Link to="/capabilities">Capabilities</Link>
            <Link to="/sectors">Sectors</Link>
            <Link to="/company">About us</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
