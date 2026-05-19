import '@testing-library/jest-dom/extend-expect';
import userEvent from '@testing-library/user-event';
import { screen } from '@testing-library/react';
import { IntlProvider } from '@edx/frontend-platform/i18n';
import { SearchContext } from '@2uinc/frontend-enterprise-catalog-search';

import { renderWithRouter } from '../../../utils/tests';
import IndustryDropdown from '../IndustryDropdown';

const defaultSearchContext = {
  refinements: {},
  dispatch: jest.fn(),
};

const esMessages = {
  'enterprise.skills.quiz.industry.label': 'Industria a la que pertenezco',
  'enterprise.skills.quiz.industry.searchPlaceholder': 'Buscar una industria...',
  'enterprise.skills.quiz.industry.searchAriaLabel': 'Escriba para buscar una industria',
};

const IndustryDropdownWrapper = ({ locale = 'en', messages }) => (
  <IntlProvider locale={locale} messages={messages}>
    <SearchContext.Provider value={defaultSearchContext}>
      <IndustryDropdown />
    </SearchContext.Provider>
  </IntlProvider>
);

describe('<IndustryDropdown />', () => {
  it('renders the English label by default', () => {
    renderWithRouter(<IndustryDropdownWrapper />, { route: '/test/skills-quiz/' });

    expect(screen.getByText('Industry I belong to')).toBeInTheDocument();
  });

  it('renders the English search placeholder when the dropdown is opened', async () => {
    const user = userEvent.setup();
    renderWithRouter(<IndustryDropdownWrapper />, { route: '/test/skills-quiz/' });

    await user.click(screen.getByText('Industry I belong to'));

    expect(screen.getByPlaceholderText('Find an industry...')).toBeInTheDocument();
  });

  it('renders the localized label and placeholder when locale is Spanish', async () => {
    const user = userEvent.setup();
    renderWithRouter(
      <IndustryDropdownWrapper locale="es-419" messages={esMessages} />,
      { route: '/test/skills-quiz/' },
    );

    expect(screen.getByText('Industria a la que pertenezco')).toBeInTheDocument();

    await user.click(screen.getByText('Industria a la que pertenezco'));

    expect(screen.getByPlaceholderText('Buscar una industria...')).toBeInTheDocument();
  });
});
