import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@codegouvfr/react-dsfr/Input';

import { AppContext } from '../../providers';
import { Container, Title } from '@/components';

export default function PimsConfiguration() {
	const { t } = useTranslation('summary_screen');
	const { pimsTitle, setPimsTitle, pimsComment, setPimsComment } = useContext(AppContext);

	return (
		<Container>
			<Title text={t('configuration.title')} level='h3' contained />
			<Input
				label={t('configuration.name.label')}
				hintText={t('configuration.name.hint')}
				nativeInputProps={{
					placeholder: t('configuration.name.placeholder'),
					value: pimsTitle,
					onChange: (e) => setPimsTitle(e.currentTarget.value || undefined),
					autoComplete: 'off',
				}}
				data-fr-analytics-rating
				id="pims-step-5__input-name"
			/>
			<Input
				label={t('configuration.comment.label')}
				hintText={t('configuration.comment.hint')}
				nativeTextAreaProps={{
					value: pimsComment,
					onChange: (e) => setPimsComment(e.currentTarget.value || undefined),
					autoComplete: 'off',
				}}
				textArea
				data-fr-analytics-rating
				id="pims-step-5__input-comment"
			/>
		</Container>
	);
}
