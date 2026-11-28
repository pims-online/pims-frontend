import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

import { AppContext } from '@/providers';
import { Container } from '@/components';

export default function FinalActions() {
	const { t } = useTranslation('final_screen');
	const { apiResponse } = useContext(AppContext);

	const size =
		apiResponse.file_size_mo > 1
			? `${apiResponse.file_size_mo.toFixed(2)} Mo`
			: `${apiResponse.file_size_ko.toFixed(2)} ko`;

	return (
		<Container>
			<p>{t('actions.introducer')}</p>
			{/* Same markup as the DSFR Download component, which cannot be used here: it forces
				download={true}, so the file would be named after the object URL instead of pims.pdf */}
			<div id="pims-step-6__download-file" className="fr-download fr-mb-6v">
				<p>
					<a
						href={apiResponse.pims_url}
						download="pims.pdf"
						className="fr-download__link"
					>
						{t('actions.download')}
						<span className="fr-download__detail">{`PDF - ${size}`}</span>
					</a>
				</p>
			</div>
		</Container>
	);
}
