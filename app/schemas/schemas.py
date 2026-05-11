# pyrefly: ignore [missing-import]
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

# 관심종목 추가 요청
class WatchlistRequest(BaseModel):
    ticker: str
    
# 관심종목 삭제 요청
class WatchlistDelete(BaseModel):
    ticker: str

# 개별 종목 정보
class StockInfo(BaseModel):
    ticker: str
    current_price: float
    change: float
    change_percent: float
    sector: str
    company_name: str

# LLM 분석 결과
class StockAnalysis(BaseModel):
    stocks:List[StockInfo]
    total_value_summary: str
    ai_report: str
    