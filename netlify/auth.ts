import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose'

const googleKeys = createRemoteJWKSet(
  new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'),
)

/** Returns the user id if the header holds a valid Firebase ID token for this project, otherwise null. */
export async function verifyUser(
  authorization: string | null,
  projectId: string,
  keys: JWTVerifyGetKey = googleKeys,
): Promise<string | null> {
  const token = authorization?.match(/^Bearer (.+)$/)?.[1]
  if (!token || !projectId) return null
  try {
    const { payload } = await jwtVerify(token, keys, {
      algorithms: ['RS256'],
      audience: projectId,
      issuer: `https://securetoken.google.com/${projectId}`,
      requiredClaims: ['sub', 'exp'],
    })
    return payload.sub || null
  } catch {
    return null
  }
}
