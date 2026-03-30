from abc import ABC, abstractmethod


class AffiliateAdapter(ABC):
    @abstractmethod
    def fetch_products(self, category: str, limit: int) -> list[dict]:
        """Return a normalized product payload list."""

    @abstractmethod
    def build_affiliate_url(self, product_id: str) -> str:
        """Return a trackable affiliate URL for a source product."""
