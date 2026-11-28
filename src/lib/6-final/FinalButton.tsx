import { useContext } from 'react';
import { Button } from '@codegouvfr/react-dsfr/Button';

import { AppContext, APP_CONTEXT_DEFAULT_VALUES } from '../../providers';
import { Container } from '@/components';

type Props = {
	navigateToHomeScreen: () => void;
	buttonTitle: string;
};

export default function FinalButton(props: Props) {
	const {
		setPosition,
		setRiskList,
		setIodePastilleEligibility,
		setStrimmingObligation,
		setGatheringPlace,
		setKitListChecked,
		setEmergencyKitStorage,
		setUsefulNumbers,
		setRadioFrequencies,
		setPimsTitle: setPimsFileName,
		setPimsComment,
		apiResponse,
		setApiResponse,
	} = useContext(AppContext);
	const onClickReset = () => {
		// 1 - Reset the values of the context
		setPosition(APP_CONTEXT_DEFAULT_VALUES.position);
		setRiskList(APP_CONTEXT_DEFAULT_VALUES.riskList);
		setIodePastilleEligibility(
			APP_CONTEXT_DEFAULT_VALUES.iodePastilleEligibility
		);
		setStrimmingObligation(APP_CONTEXT_DEFAULT_VALUES.strimmingObligation);
		setGatheringPlace(APP_CONTEXT_DEFAULT_VALUES.gatheringPlace);
		setKitListChecked(APP_CONTEXT_DEFAULT_VALUES.kitListChecked);
		setEmergencyKitStorage(APP_CONTEXT_DEFAULT_VALUES.emergencyKitStorage);
		setUsefulNumbers(APP_CONTEXT_DEFAULT_VALUES.usefulNumbers);
		setRadioFrequencies(APP_CONTEXT_DEFAULT_VALUES.radioFrequencies);
		setPimsFileName(APP_CONTEXT_DEFAULT_VALUES.pimsTitle);
		setPimsComment(APP_CONTEXT_DEFAULT_VALUES.pimsComment);
		// The final screen is being left: release the PDF kept in memory behind the object URL
		if (apiResponse.pims_url) {
			URL.revokeObjectURL(apiResponse.pims_url);
		}
		setApiResponse(APP_CONTEXT_DEFAULT_VALUES.apiResponse);
		// 2 - Navigate back to home screen
		props.navigateToHomeScreen();
	};
	return (
		<Container
			withoutMarginBottom
			flexboxAlignment="center"
			flexboxDirection="column"
		>
			<Button
				onClick={onClickReset}
				size="medium"
				priority="secondary"
				data-fr-analytics-rating
				id="pims-step-6__button-go-back-to-home"
			>
				{props.buttonTitle}
			</Button>
		</Container>
	);
}
