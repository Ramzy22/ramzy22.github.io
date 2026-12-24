---
name: serverside-pivot
description: Add an interactive pivot table over a database, DataFrame or file to a Streamlit, Dash or React app, or write the Python backend of an AG Grid Server-Side Row Model grid, with the open-source serverside-pivot package. Use when the user asks for a pivot table, cross-tab, drill-down or live analytics table.
---

# Integrate serverside-pivot

Written for version 0.4.8. Source: https://github.com/Ramzy22/serverside_pivot

## Choose the host

- Streamlit app: `pip install "serverside-pivot[streamlit]"`, needs Streamlit 1.57 or later.
- Dash app: `pip install "serverside-pivot[dash]"`.
- React app: `npm install serverside_pivot` (underscore), in the browser or with a FastAPI server (`pip install "serverside-pivot[api]"`).
- Existing AG Grid Enterprise grid: `pip install "serverside-pivot[api]"`.

## Rules

1. `load_data` takes a DataFrame, an Arrow table or an Ibis table, not a file path. Read files first, for example with `pandas.read_parquet`.
2. `duckdb://file.db` is a file relative to the app. An absolute path needs three slashes: `duckdb:///absolute/path.db`.
3. Reads are denied by default. `dev_unauthenticated=True` is for local development only. In production, pass a `RuntimeDatasetAuthorizer`.
4. Read credentials from the environment. Do not write them into the code.
5. In Streamlit, start the app through `st.App` with `routes=pivot_routes()`, and create the adapter in an `st.cache_resource` function. Each pivot needs its own `key`.
6. `":memory:"` adapters share one database. Name them apart, for example `":memory:team_a"`.
7. Give the pivot a height, and use column names that exist in the data.
8. Cell editing is not supported.
9. When finished, run the app and compare the grand total with a direct sum of the source data.

A measure is `{"field": "revenue", "agg": "sum", "label": "Revenue", "format": "currency"}`. A formula is `{"field": "margin", "agg": "formula", "label": "Margin", "formula": "[revenue] - [cost]"}`, over measures that are also in the list.

## Streamlit

```python
# app.py (start it with: streamlit run app.py)
import streamlit as st
from streamlit_serverside_pivot import pivot_routes

app = st.App("dashboard.py", routes=pivot_routes())
```

```python
# dashboard.py
import pandas as pd
import streamlit as st
from pivot_engine import create_tanstack_adapter
from streamlit_serverside_pivot import st_serverside_pivot

st.set_page_config(layout="wide")

@st.cache_resource
def get_adapter():
    adapter = create_tanstack_adapter(":memory:")
    adapter.load_data(pd.DataFrame({
        "region": ["Americas", "Americas", "Europe", "Europe"], "country": ["USA", "Canada", "Germany", "France"],
        "year": ["2024", "2025", "2024", "2025"], "revenue": [150000, 90000, 130000, 110000],
    }), "sales")
    return adapter

st_serverside_pivot(
    adapter=get_adapter(), table="sales",
    row_fields=["region", "country"], col_fields=["year"],
    val_configs=[{"field": "revenue", "agg": "sum", "label": "Revenue"}],
    key="sales-pivot",
)
```

## Dash

```python
import pandas as pd
from dash import Dash, html
from pivot_engine import create_tanstack_adapter, register_pivot_app
from serverside_pivot import DashTanstackPivot

adapter = create_tanstack_adapter(":memory:")
adapter.load_data(pd.DataFrame({
    "region": ["Americas", "Americas", "Europe", "Europe"],
    "country": ["USA", "Canada", "Germany", "France"],
    "year": ["2024", "2025", "2024", "2025"],
    "revenue": [150000, 90000, 130000, 110000],
}), "sales")

app = Dash(__name__)
app.layout = html.Div(DashTanstackPivot(
    id="pivot", table="sales", serverSide=True,
    rowFields=["region", "country"], colFields=["year"],
    valConfigs=[{"field": "revenue", "agg": "sum",
                 "format": "currency", "label": "Revenue"}],
    style={"height": "700px"},
))

# Local development only: use runtime_dataset_authorizer in production
register_pivot_app(
    app, adapter_getter=lambda: adapter,
    pivot_id="pivot", dev_unauthenticated=True,
)

if __name__ == "__main__":
    app.run()
```

## React in the browser

```tsx
import { ClientPivotTransport, PivotWorkspace } from 'serverside_pivot/react';

const orders = [
  { region: 'Americas', country: 'USA', year: '2025', revenue: 150000 },
  { region: 'Europe', country: 'Germany', year: '2025', revenue: 130000 },
];
const transport = new ClientPivotTransport({ tableName: 'orders', data: orders });

export const Orders = () => (
  <div style={{ height: '700px' }}>
    <PivotWorkspace
      table="orders" transport={transport}
      rowFields={['region', 'country']} colFields={['year']}
      valConfigs={[{ field: 'revenue', agg: 'sum', label: 'Revenue', format: 'currency' }]}
    />
  </div>
);
```

## React with a server

```tsx
import { HttpPivotTransport, LatestViewportScheduler, PivotWorkspace } from 'serverside_pivot/react';

const transport = new LatestViewportScheduler(
  new HttpPivotTransport({ endpoint: 'http://localhost:8765/v1/runtime' })
);

export const Sales = () => (
  <div style={{ height: '700px' }}>
    <PivotWorkspace
      table="sales" serverSide transport={transport} defaultTheme="bloomberg"
      rowFields={['region', 'country']} colFields={['year']}
      valConfigs={[{ field: 'revenue', agg: 'sum', label: 'Revenue' }]}
    />
  </div>
);
```

The endpoint comes from `register_runtime_http_transport`. Complete server: https://github.com/Ramzy22/serverside_pivot/blob/master/examples/flagship_runtime_server.py

## AG Grid Server-Side Row Model

```python
from fastapi import FastAPI
from pivot_engine import PivotRuntimeService, create_tanstack_adapter
from pivot_engine.runtime import register_ssrm_api
from pivot_engine.transport.ssrm import SsrmOptions

app = FastAPI()
adapter = create_tanstack_adapter("duckdb://analytics.db")
service = PivotRuntimeService(adapter_getter=lambda: adapter)

register_ssrm_api(
    app,
    lambda: service,
    current_user_dependency=current_user,  # your FastAPI auth dependency
    dataset_authorizer=authorizer,         # a RuntimeDatasetAuthorizer policy
    options=SsrmOptions(record_keys={"sales": ("order_id",)}),
)
```

```js
const gridOptions = {
  rowModelType: 'serverSide',
  getRowId: p => p.data.__ssrmId,
  columnDefs: [
    { field: 'region', rowGroup: true, hide: true,
      valueFormatter: p => (p.data?.__ssrmLabels ? p.data.__ssrmLabels.region ?? '(Blank)' : p.value) },
    { field: 'amount', aggFunc: 'sum' },
  ],
  serverSideDatasource: {
    getRows: params => fetch('/v1/ssrm/sales/rows', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params.request),
    })
      .then(r => (r.ok ? r.json() : Promise.reject(r)))
      .then(params.success, params.fail),
  },
}
```

Details: https://github.com/Ramzy22/serverside_pivot/blob/master/docs/architecture/AG_GRID_SSRM.md

## Databases

### DuckDB

```python
from pivot_engine import create_tanstack_adapter

adapter = create_tanstack_adapter("duckdb://analytics.db")      # file next to your app
adapter = create_tanstack_adapter("duckdb:///absolute/path.db")  # absolute path
adapter = create_tanstack_adapter("md:database")                 # MotherDuck
```

### Snowflake

```python
# pip install "ibis-framework[snowflake]"
adapter = create_tanstack_adapter("snowflake://user:pass@account/db/schema")

# Or bring your own Ibis connection
con = ibis.snowflake.connect(user="...", password="...", account="...", database="FINOPS/PUBLIC", warehouse="COMPUTE_WH")
warehouse = create_tanstack_adapter()
warehouse.load_data(con.table("CLOUD_COSTS"), "cloud_costs")
```

### BigQuery

```python
# pip install "ibis-framework[bigquery]"
adapter = create_tanstack_adapter("bigquery://project/dataset")
```

### PostgreSQL

```python
# pip install "ibis-framework[postgres]"
adapter = create_tanstack_adapter("postgresql://user:pass@host:5432/db")
```

### Oracle

```python
# pip install "ibis-framework[oracle]"
oracle = create_tanstack_adapter("oracle://user:pass@host:1521/service")
oracle.controller.register_sql_dataset(
    "positions",
    "SELECT desk, cob_date, pnl FROM position_history WHERE cob_date = :cob_date",
    schema={"desk": "string", "cob_date": "date", "pnl": "decimal(20, 4)"},
    parameters={"cob_date": {"type": "date", "default": "2026-12-01"}},
)
```

### Databricks

```python
# pip install "ibis-framework[databricks]"
# Set DATABRICKS_HTTP_PATH and DATABRICKS_TOKEN in the environment first
adapter = create_tanstack_adapter("databricks://host")
```

### ClickHouse

```python
# pip install "ibis-framework[clickhouse]"
adapter = create_tanstack_adapter("clickhouse://user:pass@host:8123/db")
```

### Trino

```python
# pip install "ibis-framework[trino]"
adapter = create_tanstack_adapter("trino://user@host:8080/catalog/schema")
```

### Files and DataFrames

```python
import pandas as pd

adapter = create_tanstack_adapter(":memory:")
adapter.load_data(pd.read_parquet("sales.parquet"), "sales")  # or pandas.read_csv, Polars, PyArrow

# SQLite tables are copied into DuckDB
adapter.load_data({"connection_string": "sqlite://app.sqlite", "table": "orders", "materialize": True}, "orders")
```

## Access rules

```python
from pivot_engine import RuntimeDatasetAuthorizer

authorizer = RuntimeDatasetAuthorizer({
    "sales": {
        "roles": {"analyst"},
        "operations": {"read", "export"},
        # A user with attributes={"regions": ["EMEA"]} only sees rows where region is EMEA
        "rowSecurity": {"mode": "claims", "claims": {"regions": "region"}},
    },
})
```

Pass it as `dataset_authorizer` to the HTTP and SSRM routes, or as `runtime_dataset_authorizer` with `runtime_principal_getter` to `register_pivot_app`.

## Live updates

```python
DashTanstackPivot(
    id="pivot", table="orders", serverSide=True,
    rowFields=["region"], valConfigs=[{"field": "amount", "agg": "sum"}],
    streamingConfig={"enabled": True, "transport": "dash", "cadenceMs": 250},
)

# Call this from your Kafka consumer, database trigger or CDC job
adapter.push_stream_changes("orders", [{"order_id": 1, "amount": 99.0}], mode="update", key_fields=["order_id"])
```
