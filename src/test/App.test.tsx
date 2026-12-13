import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { calculateVolauTelemetry } from '../utils/volauLunar';

const renderAtRoute = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>
  );

describe('Volau Lunar & Traditional Fijian Seasonal Engine', () => {
  it('matches live Volau telemetry for 12 Dec 2026 in Pacific/Fiji', () => {
    // 2026-12-12 06:00 UTC is 2026-12-12 18:00 in Pacific/Fiji (UTC+12)
    const t = calculateVolauTelemetry(new Date(Date.UTC(2026, 11, 12, 6, 0, 0)));
    expect(t.dateIso).toBe('2026-12-12');
    expect(t.phaseNameEn).toBe('Waxing Crescent');
    expect(t.phaseNameFj).toBe('Toka ni Vula Vou');
    expect(t.illuminationPercent).toBe(19);
    expect(t.tidalState).toBe('Moderate Tide (Ua Lailai)');
    expect(t.lunarPlantingCue).toBe('Toka ni Vula Vou ki na Veimama Nivula (7 na siga)');
    expect(t.fijianCalendarMonth).toBe('Tiseba');
    expect(t.fijianMonthName).toBe('Vula I Nuqa Lailai');
    expect(t.fijianSeasonLabel).toBe('Month of Low Availability of Rabbitfish');
    expect(t.cropIndicator).toBe('Breadfruit maturity. Planting various crops.');
    expect(t.maritimeIndicator).toBe('Rabbitfish low supply. Sharks breeding.');
  });

  it('maps authoritative Volau 12-month Fijian seasonal titles accurately', () => {
    const jan = calculateVolauTelemetry(new Date(Date.UTC(2026, 0, 15, 0, 0, 0)));
    expect(jan.fijianMonthName).toBe('Vula I Nuqa Levu');

    const aug = calculateVolauTelemetry(new Date(Date.UTC(2026, 7, 15, 0, 0, 0)));
    expect(aug.fijianMonthName).toBe('Vula I Senidrala');

    const oct = calculateVolauTelemetry(new Date(Date.UTC(2026, 9, 15, 0, 0, 0)));
    expect(oct.fijianMonthName).toBe('Vula I Balolo Lailai');

    const nov = calculateVolauTelemetry(new Date(Date.UTC(2026, 10, 15, 0, 0, 0)));
    expect(nov.fijianMonthName).toBe('Vula I Balolo Levu');
  });

  it('handles historical dates and invalid Date objects gracefully', () => {
    const past = calculateVolauTelemetry(new Date(Date.UTC(1990, 9, 15, 0, 0, 0)));
    expect(past.lunarAgeDays).toBeGreaterThanOrEqual(0);
    expect(past.lunarAgeDays).toBeLessThanOrEqual(30);
    expect(past.illuminationPercent).toBeGreaterThanOrEqual(0);
    expect(past.illuminationPercent).toBeLessThanOrEqual(100);
    expect(past.fijianMonthName).toBe('Vula I Balolo Lailai');

    const invalid = calculateVolauTelemetry(new Date('not-a-date'));
    expect(invalid.phaseNameEn.length).toBeGreaterThan(0);
    expect(invalid.fijianMonthName.length).toBeGreaterThan(0);
  });

  it('keeps dateIso, formattedDate, and Fijian seasonal month aligned in Pacific/Fiji timezone across UTC month boundary', () => {
    // 2026-03-31 15:00 UTC is 2026-04-01 03:00 in Pacific/Fiji (UTC+12)
    const t = calculateVolauTelemetry(new Date(Date.UTC(2026, 2, 31, 15, 0, 0)));
    expect(t.dateIso).toBe('2026-04-01');
    expect(t.formattedDate).toMatch(/1\s+Apr\s+2026/i);
    expect(t.fijianMonthName).toBe('Vula I Gasau');
  });
});

describe('Meridian Solutions Multipage Website Integration', () => {
  it('renders the Home page with logo blend, hero, intro, stats, and 4-page navigation', () => {
    renderAtRoute('/');

    expect(
      screen.getByRole('heading', {
        name: /Good local businesses, built to last\./i,
      })
    ).toBeInTheDocument();

    const logos = screen.getAllByAltText('Meridian Solutions Pte Limited');
    expect(logos.length).toBeGreaterThanOrEqual(2);
    expect(logos[0]).toHaveAttribute('src', '/assets/meridian-logo.jpg');
    expect(logos[0]).toHaveClass('meridian-logo-blend');

    const primaryNav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    expect(within(primaryNav).getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'What We Do' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Our Work' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Team & Talk' })).toBeInTheDocument();
  });

  it('navigates across all 4 pages via top navigation links', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const primaryNav = screen.getByRole('navigation', { name: /Primary Navigation/i });

    // Navigate to What We Do
    await user.click(within(primaryNav).getByRole('link', { name: 'What We Do' }));
    expect(screen.getByText(/Money, Books & Grants/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /You walk away with a ready-to-submit business plan, a 12-month cashbook, and completed registration papers for grants and bank loans\./i
      )
    ).toBeInTheDocument();
    expect(screen.getByText(/We visit you on site/i)).toBeInTheDocument();

    // Navigate to Our Work
    await user.click(within(primaryNav).getByRole('link', { name: 'Our Work' }));
    expect(screen.getByText(/NaVualiku & MTCA Grants/i)).toBeInTheDocument();
    const volauBar = screen.getByTestId('volau-telemetry-bar');
    expect(within(volauBar).getByText(/Open Volau App/i)).toBeInTheDocument();

    // Navigate to Team & Talk
    await user.click(within(primaryNav).getByRole('link', { name: 'Team & Talk' }));
    const teamNames = [
      'Adriu Bulisolevu',
      'Miliseini Matai',
      'Daniel Ganilau Ligairi',
      'Jonetani Jioji',
      'Ratu Meli Rokotakala',
      'Lekima Bureilobau',
    ];
    for (const name of teamNames) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeInTheDocument();
  });

  it('switches key headings, nav labels, and contact form labels between English and iTaukei via EN/FJ toggle', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const fjButtons = screen.getAllByRole('button', { name: 'FJ' });
    await user.click(fjButtons[0]);

    expect(
      screen.getByRole('heading', {
        name: /Bisinisi vakoro vinaka, tara me tudei\./i,
      })
    ).toBeInTheDocument();
    const primaryNav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    expect(within(primaryNav).getByRole('link', { name: 'Vale' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Na Veiqaravi' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Timi & Veitaratara' })).toBeInTheDocument();

    // Contact form labels also switch cleanly to iTaukei
    await user.click(within(primaryNav).getByRole('link', { name: 'Timi & Veitaratara' }));
    expect(screen.getByRole('button', { name: /Vakauta na iTukutuku/i })).toBeInTheDocument();

    const enButtons = screen.getAllByRole('button', { name: 'EN' });
    await user.click(enButtons[0]);
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeInTheDocument();
  });

  it('routes to Team & Talk with Small Business tab pre-selected when clicking Get Your Business Ready', async () => {
    const user = userEvent.setup();
    Element.prototype.scrollIntoView = vi.fn();
    renderAtRoute('/');

    await user.click(screen.getByRole('button', { name: /Get Your Business Ready/i }));

    const msmeTab = screen.getByRole('tab', { name: /Small Business \/ Co-op/i });
    expect(msmeTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Register my business (ROC / FRCS)')).toBeInTheDocument();
    expect(screen.getByText('Business plan or grant')).toBeInTheDocument();
  });

  it('validates and submits the Contact Form across tabs on /contact', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ success: 'true', message: 'Email sent' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    try {
      renderAtRoute('/contact');

      // Submitting empty shows validation alert
      await user.click(screen.getByRole('button', { name: /Send Message/i }));
      expect(screen.getByRole('alert')).toHaveTextContent(/Please add your name/i);
      expect(fetchSpy).not.toHaveBeenCalled();

      // Switch to Websites & Digital Tools tab and fill required fields
      await user.click(screen.getByRole('tab', { name: /Websites & Digital Tools/i }));
      await user.type(screen.getByLabelText(/Your Name/i), 'Mereoni Ratu');
      await user.type(screen.getByLabelText(/Phone, WhatsApp, or Email/i), '+679 7001234');
      await user.type(screen.getByLabelText(/Business or Organization Name/i), 'Cakaudrove Lodge');

      await user.click(screen.getByRole('button', { name: /Send Message/i }));

      const statusBanner = await screen.findByRole('status');
      expect(statusBanner).toHaveTextContent(
        /We’ve got your message and someone from our team will be in touch soon\./i
      );
      expect(statusBanner).toHaveTextContent(/Mereoni Ratu/i);

      expect(fetchSpy).toHaveBeenCalledWith(
        'https://formsubmit.co/ajax/projects@meridiansolutionsfiji.com',
        expect.objectContaining({
          method: 'POST',
        })
      );
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('opens and closes the Capability Profile PDF modal from any page', async () => {
    const user = userEvent.setup();
    renderAtRoute('/capabilities');

    const profileButtons = screen.getAllByRole('button', { name: /Capability Profile \(PDF\)/i });
    await user.click(profileButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Print \/ Save as PDF/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Close capability profile/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('toggles mobile navigation drawer and updates province map selection on /contact', async () => {
    const user = userEvent.setup();
    renderAtRoute('/contact');

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    await user.click(menuButton);
    expect(screen.getByRole('navigation', { name: /Mobile Navigation/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Close navigation menu/i }));
    expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();

    const macuataBtn = screen.getByRole('button', { name: /^macuata$/i });
    expect(macuataBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(macuataBtn);
    expect(macuataBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Macuata Province')).toBeInTheDocument();
  });

  it('renders accessible LinkedIn links in both the Footer and Contact section', () => {
    renderAtRoute('/contact');

    const linkedinLinks = screen.getAllByRole('link', {
      name: 'Follow Meridian Solutions PTE Limited on LinkedIn',
    });
    expect(linkedinLinks).toHaveLength(2);

    for (const link of linkedinLinks) {
      expect(link).toHaveAttribute(
        'href',
        'https://www.linkedin.com/company/meridian-solutions-pte-ltd/'
      );
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveTextContent('LinkedIn');
      expect(link.querySelector('svg')).toBeInTheDocument();
    }
  });
});
