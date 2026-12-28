/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
import Logo from '@site/static/img/logo.svg';
import React from 'react';

import LinkItem from '@theme/Footer/LinkItem';

import {FooterNewsletterForm} from '../../../../components/Newsletter';

const SOCIAL_LINKS = [
  {
    href: 'https://www.linkedin.com/company/pomerium-inc',
    label: 'Pomerium on LinkedIn',
    iconClass: 'fa-brands fa-linkedin-in',
  },
  {
    href: 'https://twitter.com/pomerium_io',
    label: 'Pomerium on X',
    iconClass: 'fa-brands fa-x-twitter',
  },
  {
    href: 'https://github.com/pomerium',
    label: 'Pomerium on GitHub',
    iconClass: 'fa-brands fa-github',
  },
  {
    href: 'https://discuss.pomerium.com/',
    label: 'Pomerium Discuss',
    iconClass: 'fa-brands fa-discourse',
  },
];

function ColumnLinkItem({item}) {
  return item.html ? (
    <li
      className="footer__item text--left" // Developer provided the HTML, so assume it's safe.
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: item.html,
      }}
    />
  ) : (
    <li key={item.href || item.to} className="footer__item text--left">
      <LinkItem item={item} />
    </li>
  );
}

function Column({column}) {
  return (
    <div className="col footer__col">
      <ul className="footer__items" style={{listStyleType: 'none'}}>
        <li>
          <span className="footer__title text--left">{column.title}</span>
        </li>
        {column.items.map((item, i) => (
          <ColumnLinkItem key={i} item={item} />
        ))}
      </ul>
    </div>
  );
}

export default function FooterLinksMultiColumn({columns}) {
  return (
    <div className="row footer__links text--left">
      <div className="col footer__col">
        <ul className="footer__items" style={{listStyleType: 'none'}}>
          <li>
            <a href="https://www.pomerium.com">
              <Logo />
            </a>
          </li>
          {SOCIAL_LINKS.map((item) => (
            <li key={item.href} style={{display: 'inline-block'}}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer" // cSpell:ignore noopener noreferrer
                aria-label={item.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px',
                  color: 'var(--ifm-color-primary)',
                }}>
                <span className={item.iconClass} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      {columns.map((column, i) => (
        <Column key={i} column={column} />
      ))}
      <FooterNewsletterForm />
    </div>
  );
}
