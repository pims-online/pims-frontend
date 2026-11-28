import { useTranslation } from 'react-i18next';

import HeaderGovernment from './HeaderGovernment';

export default function Header() {
	const { t } = useTranslation('header');
	return <HeaderGovernment t={t} />;
}
