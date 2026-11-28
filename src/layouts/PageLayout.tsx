import { clsx } from 'clsx';
import { useIsDark } from '@codegouvfr/react-dsfr/useIsDark';

import Header from './components/header/Header';
import Footer from './components/Footer';
import { ConsentBannerAndConsentManagement } from './components/consentManagement';

type Props = {
	children: React.ReactNode;
};

export default function PageLayout(props: Props) {
	const { isDark } = useIsDark();
	return (
		<div
			className={clsx('pims__main-layout', isDark ? 'pims-dark' : 'pims-light')}
			id="pims-application"
		>
			<ConsentBannerAndConsentManagement />
			<Header />
			{props.children}
			<Footer />
		</div>
	);
}
