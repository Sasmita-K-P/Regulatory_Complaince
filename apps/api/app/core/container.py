class Container:
    """Dependency injection placeholder for service wiring."""

    def __init__(self) -> None:
        self.services: dict[str, object] = {}


container = Container()
