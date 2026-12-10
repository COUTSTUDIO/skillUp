import { jsonRequest } from '../../../shared/api/httpClient';

export const onSubmitVisitorDetails = async (payload) => {
    const data = await jsonRequest('/public/visitor/register', {
        method: 'POST',
        body: JSON.stringify(payload),
    });

    if (!data?.id) {
        throw new Error('Visitor registration did not return a visitor ID.');
    }

    localStorage.setItem('visitorId', String(data.id));
    return data;
};
