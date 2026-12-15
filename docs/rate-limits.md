# Rate limits

Every client may send 20 requests at once and 5 a second after that. Past that, the API answers
429 Too Many Requests with a Retry-After header giving the seconds to wait.

Clients are told apart by X-Forwarded-For. Change the limits with the options of rateLimit().
