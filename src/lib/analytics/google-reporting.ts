import { SignJWT, importPKCS8 } from "jose";
type MetricResult={status:"not_configured"|"unavailable"|"ok";metrics?:Record<string,number>};
const unavailable:MetricResult={status:"unavailable"};
async function token(scope:string) {
  const issuer=process.env.RTI_GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const key=process.env.RTI_GOOGLE_PRIVATE_KEY?.replace(/\\n/g,"\n");
  if(!issuer||!key) return null;
  const jwt=await new SignJWT({scope}).setProtectedHeader({alg:"RS256"}).setIssuer(issuer).setAudience("https://oauth2.googleapis.com/token").setIssuedAt().setExpirationTime("55m").sign(await importPKCS8(key,"RS256"));
  const res=await fetch("https://oauth2.googleapis.com/token",{method:"POST",body:new URLSearchParams({grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion:jwt}),cache:"no-store",signal:AbortSignal.timeout(8000)});
  if(!res.ok)throw new Error("token unavailable");const body=await res.json();if(typeof body.access_token!=="string")throw new Error("invalid response");return body.access_token as string;
}
export async function gaReport():Promise<MetricResult>{
  const id=process.env.RTI_GA4_PROPERTY_ID?.trim();if(!id||!/^\d+$/.test(id))return {status:"not_configured"};
  try {const access=await token("https://www.googleapis.com/auth/analytics.readonly");if(!access)return {status:"not_configured"};const metrics=["sessions","activeUsers","screenPageViews","keyEvents"];const response=await fetch("https://analyticsdata.googleapis.com/v1beta/properties/"+id+":runReport",{method:"POST",headers:{Authorization:"Bearer "+access,"Content-Type":"application/json"},body:JSON.stringify({dateRanges:[{startDate:"28daysAgo",endDate:"yesterday"}],metrics:metrics.map(name=>({name}))}),cache:"no-store",signal:AbortSignal.timeout(8000)});if(!response.ok)return unavailable;const data=await response.json();return {status:"ok",metrics:Object.fromEntries(metrics.map((name,i)=>[name,Number(data.rows?.[0]?.metricValues?.[i]?.value??0)]))};}catch{return unavailable;}
}
export async function searchReport():Promise<MetricResult>{
  const site=process.env.RTI_GSC_SITE_URL?.trim();if(!site||!["sc-domain:rtiinstitute.id","https://rtiinstitute.id/"].includes(site))return {status:"not_configured"};
  try {const access=await token("https://www.googleapis.com/auth/webmasters.readonly");if(!access)return {status:"not_configured"};const date=(n:number)=>new Date(Date.now()-n*86400000).toISOString().slice(0,10);const response=await fetch("https://www.googleapis.com/webmasters/v3/sites/"+encodeURIComponent(site)+"/searchAnalytics/query",{method:"POST",headers:{Authorization:"Bearer "+access,"Content-Type":"application/json"},body:JSON.stringify({startDate:date(30),endDate:date(3),type:"web",rowLimit:1}),cache:"no-store",signal:AbortSignal.timeout(8000)});if(!response.ok)return unavailable;const data=await response.json();const row=data.rows?.[0];return {status:"ok",metrics:{clicks:Number(row?.clicks??0),impressions:Number(row?.impressions??0),ctrPercent:Number(row?.ctr??0)*100,position:Number(row?.position??0)}};}catch{return unavailable;}
}

export function reportingWindowStart(): Date { return new Date(Date.now() - 28 * 86400000); }
