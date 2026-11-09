export type ClassName='CN'|'MCI'|'AD';
export type ClinicalFields={age:number|null;sex:number|null;mmse:number|null;adas_cog13:number|null;cdr_global:number|null;apoe4:number|null};
export type Health={ready:boolean;message:string;pipeline_id:string;model_sha256:string;retention_hours:number;raw_scan_preprocessing?:boolean;new_case_explanations?:boolean};
export type PredictionResult={schema:string;case_id:string;request_id:string;research_only:boolean;model_sha256:string;predicted_class:ClassName;probabilities:Record<ClassName,number>;input_sha256:Record<string,string>;preparation:Record<string,unknown>;missing_clinical_fields:string[];explanations:{status:string;message?:string;target_class_index?:number}};
export type Job={id:string;case_id:string;status:'queued'|'running'|'completed'|'failed'|'interrupted';stage:string;created:number;updated:number;error:string|null;result?:PredictionResult;predicted_class?:ClassName;reused?:boolean};
export type Connection={url:string;token:string;health:Health};
