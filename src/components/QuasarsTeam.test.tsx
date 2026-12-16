// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { QuasarsTeam, TEAM_CONTACT_URL, TEAM_NAME } from './QuasarsTeam';

afterEach(() => cleanup());

describe('QuasarsTeam', () => {
  it('shows the team name, the logo and every member', () => {
    render(<QuasarsTeam />);
    expect(screen.getByRole('heading', { name: TEAM_NAME })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'The Quasars logo' })).toBeTruthy();
    const table = screen.getByRole('table');
    const rows = within(table).getAllByRole('row');
    // One header row plus six members.
    expect(rows).toHaveLength(7);
    expect(within(table).queryByRole('rowheader', { name: 'Nebula' })).toBeNull();
    expect(within(table).getByRole('rowheader', { name: 'Nova Henry' })).toBeTruthy();
    expect(within(table).getByRole('rowheader', { name: 'Jonas Kahnwald' })).toBeTruthy();
    expect(within(table).queryByRole('rowheader', { name: 'Black Hole' })).toBeNull();
  });

  it('links the examination board request to Nova Henry on Telegram', () => {
    render(<QuasarsTeam />);
    const link = screen.getByRole('link', { name: 'Message Nova Henry on Telegram' });
    expect(link.getAttribute('href')).toBe(TEAM_CONTACT_URL);
    expect(TEAM_CONTACT_URL).toBe('https://t.me/novahenry78');
  });
});
