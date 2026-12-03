# CancerLike: A Pan-Mammalian Transcriptomics Explorer
CancerLike is a web app built on a public RNA-seq dataset of tumor samples from 16 mammal species. This dataset was generated using the [Paipu pipeline framework](https://doi.org/10.64898/2026.05.14.725161). CancerLike enables users to filter the data, visualize it in different ways, perform differential expression analysis on it, and download the expression data and results without writing a line of code.

### Getting Started: Running CancerLike Locally
Download the data from [Zenodo](https://zenodo.org/records/19904328). You only need the deduplicated expression and metadata files (i.e. `Paipu_deduplicated_expression.tsv` and `Paipu_deduplicated_metadata.tsv`). Once you've downloaded the expression and metadata files, move them both into a `data/raw` directory within the root directory.

Install dependencies (perform once):
```
# navigate to root directory, i.e. senior-project/
uv sync
cd web && npm ci
```

Start the backend and frontend in separate terminals:
```
# start the backend in one terminal:
# (in the root directory)
make prep  # prepares the expression matrix for visualization
make dev

# in a separate terminal, start the frontend:
# (in the root directory)
make wdev
```
If the backend make commands throw a `ModuleNotFoundError: No module named 'cancerlike'\n make: *** [dev] Error 1` AND you're on MacOS, try prepending `PYTHONPATH=src UV_NO_SYNC=1 ` to each command (i.e. `PYTHONPATH=src UV_NO_SYNC=1 make prep` and `PYTHONPATH=src UV_NO_SYNC=1 make dev`) to resolve the issue.

Navigate to localhost:3000 in a browser to interact with the UI.


### Dev Reference
Useful (populated) metadata fields:
- `organism_scientific_name` -> species
- `run_accession` -> unique ID
- `paipu_tissue_final` -> tissue type
- `paipu_cancer_type_final` -> cancer type


### Free Vercel Deployment for User Testing

The project is deployed to Vercel via the repository [youngrach/senior-project](https://github.com/youngrach/senior-project), cloned from this repository to get around restrictions regarding deployment and repo ownership. Check it out at [https://cancerlike.vercel.app](https://cancerlike.vercel.app). Note: the hosted app may not be up-to-date with the most recent changes in this repository, since it pulls from a different repository.
