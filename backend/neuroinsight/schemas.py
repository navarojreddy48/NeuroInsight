from typing import Literal
from pydantic import BaseModel,ConfigDict,Field,model_validator

class Clinical(BaseModel):
    model_config=ConfigDict(extra='forbid',strict=True,allow_inf_nan=False)
    age:float|None=Field(ge=18,le=120)
    sex:Literal[1,2]|None
    mmse:float|None=Field(ge=0,le=30)
    adas_cog13:float|None=Field(ge=0,le=85)
    cdr_global:Literal[0,.5,1,2,3]|None
    apoe4:Literal[0,1,2]|None
    education:float|None=Field(default=None,ge=0,le=30)
    @model_validator(mode='before')
    @classmethod
    def no_booleans(cls,value):
        if isinstance(value,dict) and any(isinstance(x,bool) for x in value.values()):raise ValueError('Clinical scores cannot be booleans.')
        return value

class Preparation(BaseModel):
    model_config=ConfigDict(extra='forbid',strict=True)
    case_id:str=Field(pattern=r'^[A-Za-z0-9_-]{3,40}$')
    pipeline_id:str=Field(min_length=8,max_length=100)
    reviewed:bool
    paired_subject:bool
    registration_passed:bool
    grid_mm:list[float|int]
    mri_sha256:str=Field(pattern='^[a-f0-9]{64}$')
    pet_sha256:str=Field(pattern='^[a-f0-9]{64}$')
    mask_sha256:str|None=None
    roi_sha256:str|None=None
    @model_validator(mode='after')
    def review(self):
        if not all([self.reviewed,self.paired_subject,self.registration_passed]) or self.grid_mm!=[2,2,2]:raise ValueError('Pairing, registration and preprocessing review must pass.')
        if self.mri_sha256==self.pet_sha256:raise ValueError('MRI and PET must be different volumes.')
        return self

class RawMetadata(BaseModel):
    model_config=ConfigDict(extra='forbid',strict=True)
    tracer:Literal['AV45']
    nominal_fwhm_mm:Literal[6,8]
    static_3d:Literal[True]
    paired_subject:Literal[True]
    attenuation_corrected:Literal[True]
    t1_weighted_mri:Literal[True]

class UserRegisterRequest(BaseModel):
    model_config = ConfigDict(extra='ignore')
    email: str
    password: str
    full_name: str
    role: str = 'researcher'

class UserLoginRequest(BaseModel):
    model_config = ConfigDict(extra='forbid')
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    role: str

class AuthResponse(BaseModel):
    token: str
    user: UserResponse
