import yfinance as yf
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .schemas.schemas import WatchlistRequest, WatchlistDelete, StockInfo, StockAnalysis

app = FastAPI()

# CORS 설정: 모든 곳에서 오는 요청을 허용합니다 (개발용)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "주식 분석 AI 서버가 성공적으로 실행되었습니다. ",
            "status" : "running"}


@app.post("/watchlist",response_model=StockInfo)
def add_to_watchlist(request: WatchlistRequest):
    ticker_input = request.ticker.upper()
    stock = yf.Ticker(ticker_input)

    # 종목 기본 정보
    info = stock.info
    current_price = info.get('currentPrice')
    sector = info.get('sector', 'N/A')
    company_name = info.get('longName')
    
    # 가격 정보 가져오기
    hist = stock.history(period="1d")
    if hist.empty:
        raise HTTPException(status_code=404, detail="종목 데이터를 찾을 수 없습니다.")
    
    current_price = hist['Close'].iloc[-1]
    previous_close = info.get('previousClose', current_price)
    
    change = current_price - previous_close
    change_percent = (change / previous_close) * 100 if previous_close != 0 else 0
    currency = info.get('currency', 'KRW')
    
    stock_info = StockInfo(
        ticker=ticker_input,
        current_price=current_price,
        change=change,
        change_percent=change_percent,
        sector=sector,
        company_name=company_name
    )
    
    print(f"추가된 종목: {ticker_input}")
    return stock_info
    