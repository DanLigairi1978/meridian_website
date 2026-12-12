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
    expect(t.tidalState).toBe('Neap / Moderate Tide (Ua Lailai)');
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
  it('renders the Home page with logo blend, hero, intro, telemetry, and 4-page navigation', () => {
    renderAtRoute('/');

    expect(
      screen.getByRole('heading', {
        name: /Grassroots to Commercial Readiness\. Built in Vanua Levu\./i,
      })
    ).toBeInTheDocument();

    const logos = screen.getAllByAltText('Meridian Solutions Pte Limited');
    expect(logos.length).toBeGreaterThanOrEqual(2);
    expect(logos[0]).toHaveAttribute('src', '/assets/meridian-logo.jpg');
    expect(logos[0]).toHaveClass('meridian-logo-blend');

    const primaryNav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    expect(within(primaryNav).getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Capabilities' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Track Record' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Team & Contact' })).toBeInTheDocument();
  });

  it('navigates across all 4 pages via top navigation links', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const primaryNav = screen.getByRole('navigation', { name: /Primary Navigation/i });

    // Navigate to Capabilities
    await user.click(within(primaryNav).getByRole('link', { name: 'Capabilities' }));
    expect(
      screen.getByText(/Financial Management & Access to Finance/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/On-Site Vanua Levu Audit/i)).toBeInTheDocument();

    // Navigate to Track Record & Platforms
    await user.click(within(primaryNav).getByRole('link', { name: 'Track Record' }));
    expect(screen.getByText(/NaVualiku & MTCA MSME Grants/i)).toBeInTheDocument();
    const volauBar = screen.getByTestId('volau-telemetry-bar');
    expect(within(volauBar).getByText(/Powered by Volau Data Engine/i)).toBeInTheDocument();

    // Navigate to Team & Contact
    await user.click(within(primaryNav).getByRole('link', { name: 'Team & Contact' }));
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
    expect(screen.getByRole('button', { name: /Send Dispatch/i })).toBeInTheDocument();
  });

  it('switches key headings and nav labels between English and iTaukei via EN/FJ toggle', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const fjButtons = screen.getAllByRole('button', { name: 'FJ' });
    await user.click(fjButtons[0]);

    expect(
      screen.getByRole('heading', {
        name: /Mai na Koro ki na Bisinisi Vakadonui\. Tara e Vanua Levu\./i,
      })
    ).toBeInTheDocument();
    const primaryNav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    expect(within(primaryNav).getByRole('link', { name: 'Vale' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Noda Vuku' })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Timi & Veitaratara' })).toBeInTheDocument();
    expect(screen.queryByText(/Tevoro/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Timu/i)).not.toBeInTheDocument();

    const enButtons = screen.getAllByRole('button', { name: 'EN' });
    await user.click(enButtons[0]);

    expect(
      screen.getByRole('heading', {
        name: /Grassroots to Commercial Readiness\. Built in Vanua Levu\./i,
      })
    ).toBeInTheDocument();
  });

  it('routes to Team & Contact with MSME tab pre-selected when clicking Get Grant & Business Ready', async () => {
    const user = userEvent.setup();
    Element.prototype.scrollIntoView = vi.fn();
    renderAtRoute('/');

    await user.click(screen.getByRole('button', { name: /Get Grant & Business Ready/i }));

    const msmeTab = screen.getByRole('tab', { name: /MSME \/ Cooperative/i });
    expect(msmeTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('ROC/FRCS Registration')).toBeInTheDocument();
    expect(screen.getByText('Business Plan/Grant')).toBeInTheDocument();
  });

  it('validates and submits the Smart Triage Contact Form across tabs on /contact', async () => {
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
      await user.click(screen.getByRole('button', { name: /Send Dispatch/i }));
      expect(screen.getByRole('alert')).toHaveTextContent(/Please enter your name/i);
      expect(fetchSpy).not.toHaveBeenCalled();

      // Switch to Digital / Web Build tab and fill required fields
      await user.click(screen.getByRole('tab', { name: /Digital \/ Web Build/i }));
      await user.type(screen.getByLabelText(/Your Name/i), 'Mereoni Ratu');
      await user.type(screen.getByLabelText(/Phone \/ WhatsApp or Email/i), '+679 7001234');
      await user.type(screen.getByLabelText(/Organization \/ Operator Name/i), 'Cakaudrove Lodge');

      await user.click(screen.getByRole('button', { name: /Send Dispatch/i }));

      const statusBanner = await screen.findByRole('status');
      expect(statusBanner).toHaveTextContent(
        /Your request has been sent and a project lead will be in touch with you ASAP/i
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
});
