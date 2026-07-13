from pydantic import BaseModel

class ModuleRequest(BaseModel):
    title: str