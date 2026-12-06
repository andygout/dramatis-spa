import { useParams } from 'react-router';

import { useGetLocaleQuery } from '../../../redux/slices/api.js';
import { InstanceFacet, InstanceLinksList, MaterialsList } from '../../components/index.js';
import { InstancePageWrapper } from '../../page-wrappers/index.js';

const Locale = () => {
	const { uuid } = useParams();

	const { data: locale = {} } = useGetLocaleQuery(uuid);

	const { surLocales, subLocales, materials } = locale;

	return (
		<InstancePageWrapper instance={locale}>
			{surLocales?.length > 0 && (
				<InstanceFacet labelText="Is within">
					<InstanceLinksList instances={surLocales} />
				</InstanceFacet>
			)}

			{subLocales?.length > 0 && (
				<InstanceFacet labelText="Contains">
					<InstanceLinksList instances={subLocales} />
				</InstanceFacet>
			)}

			{materials?.length > 0 && (
				<InstanceFacet labelText="Materials as setting">
					<MaterialsList materials={materials} />
				</InstanceFacet>
			)}
		</InstancePageWrapper>
	);
};

export default Locale;
