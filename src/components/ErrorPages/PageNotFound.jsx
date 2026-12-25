import { Link } from 'react-router';
import { PATHS } from '../../paths';
import { Trans } from '@lingui/react/macro';

function PageNotFound() {
  return (
    <div className="error-page" style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '4rem', margin: '0 0 10px', color: '#dc2626' }}>404</h1>
      <h2 style={{ margin: '0 0 16px' }}><Trans>Page non trouvée</Trans></h2>
      <p style={{ color: '#6b7280', marginBottom: '24px' }}>
        <Trans>Oups ! La page que vous recherchez n'existe pas ou a été déplacée.</Trans>
      </p>
      <Link
        to={PATHS.TODOS.href}
        style={{
          display: 'inline-block',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          padding: '10px 18px',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: '500',
        }}
      >
        <Trans>Retour aux tâches</Trans>
      </Link>
    </div>
  );
}

export default PageNotFound;